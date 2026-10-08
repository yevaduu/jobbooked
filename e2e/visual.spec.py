"""JOBBOOKED visual QA — Playwright (Python) screenshot + overflow matrix.

Run:
    npm run build && npm run preview -- --port 4173 &
    python e2e/visual.spec.py

Outputs PNGs to e2e/screenshots/. Fails (non-zero exit) if any viewport shows
horizontal document overflow, blank pages, HTTP errors or console errors.
"""
import os
import sys
from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173"
OUT = os.path.join(os.path.dirname(__file__), "screenshots")
ROUTES = ["/", "/services", "/services/ac-repair", "/services/plumbing-repair",
          "/emergency", "/quote", "/book", "/projects", "/service-areas",
          "/about", "/faq", "/contact", "/demo-request", "/definitely-not-a-page"]
DESKTOP = [(1280, 800), (1440, 900), (1920, 1080), (2560, 1440)]
MOBILE = [(320, 800), (375, 812), (390, 844), (430, 932)]
TABLET = [(768, 1024), (1024, 768)]


def fname(w, h, route):
    return f"{w}x{h}_{route.strip('/').replace('/', '-') or 'home'}.png"


problems = []
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w, h in DESKTOP + MOBILE + TABLET:
        page = browser.new_page(viewport={"width": w, "height": h})
        errors = []
        page.on("console", lambda m, errs=errors: errs.append(m.text) if m.type == "error" else None)
        for r in ROUTES:
            resp = page.goto(BASE + r, wait_until="networkidle")
            status = resp.status if resp else 0
            sw = page.evaluate("document.documentElement.scrollWidth")
            cw = page.evaluate("document.documentElement.clientWidth")
            body_h = page.evaluate("document.body.scrollHeight")
            if status != 200 and r != "/definitely-not-a-page":
                problems.append(f"HTTP {status} {w}x{h} {r}")
            if sw > cw + 1:
                problems.append(f"OVERFLOW {w}x{h} {r}: scrollWidth={sw} clientWidth={cw}")
            if body_h < 100:
                problems.append(f"BLANK PAGE {w}x{h} {r}")
            page.screenshot(path=os.path.join(OUT, fname(w, h, r)), full_page=(w >= 1280))
        if errors:
            problems.append(f"CONSOLE ERRORS at {w}x{h}: {errors[:3]}")
        page.close()

    # Flow captures (mobile)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.goto(BASE + "/quote", wait_until="networkidle")
    try:
        page.get_by_text("AC Repair", exact=False).first.click()
        page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(OUT, "flow-quote-step2.png"))
    except Exception as e:
        problems.append(f"QUOTE CLICK FAIL: {e}")
    page.goto(BASE + "/emergency", wait_until="networkidle")
    page.screenshot(path=os.path.join(OUT, "flow-emergency.png"))
    page.goto(BASE + "/book", wait_until="networkidle")
    page.screenshot(path=os.path.join(OUT, "flow-book.png"))
    page.goto(BASE + "/", wait_until="networkidle")
    page.screenshot(path=os.path.join(OUT, "mobile-sticky-cta.png"))
    menu = page.get_by_role("button", name="Open menu")
    if menu.count():
        menu.click()
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(OUT, "nav-open.png"))
    page.close()

    # Desktop hero above-the-fold capture
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto(BASE + "/", wait_until="networkidle")
    page.screenshot(path=os.path.join(OUT, "hero-1440-abovefold.png"))
    page.close()
    browser.close()

if problems:
    print("\n".join(problems))
    sys.exit(1)
print("Visual matrix OK — no overflow, no blank pages, no console errors.")
