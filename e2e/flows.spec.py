"""JOBBOOKED interactive E2E flows — Playwright (Python).

Stable locator strategy (Phase 8 selector audit):
  1. get_by_role / get_by_label first
  2. data-testid only where semantics are ambiguous (radio groups, step buttons)
No CSS classes, no nth-child, no generated ids.

Run:
    npm run build && npm run preview -- --port 4173 &
    python3 e2e/flows.spec.py
"""
import sys
from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173"
problems = []


def check(name, fn):
    try:
        fn()
        print(f"  ok  {name}")
    except Exception as e:
        problems.append(f"{name}: {e}")
        print(f"FAIL  {name}: {e}")


def quote_flow(page):
    def run():
        page.goto(BASE + "/quote", wait_until="networkidle")
        # Step 1: service selection (radio group -> testid is the stable handle)
        page.get_by_test_id("quote-service-ac-repair").check()
        page.get_by_test_id("quote-next").click()
        # Step 2: describe problem (accessible label)
        page.get_by_label("Describe the problem").fill("AC blows warm air and the outdoor unit cycles oddly.")
        page.get_by_test_id("quote-next").click()
        # Step 3: urgency
        page.get_by_test_id("quote-urgency-this-week").check()
        page.get_by_test_id("quote-next").click()
        # Step 4: location (demo areas)
        page.get_by_label("Where is the property?").select_option(index=1)
        page.get_by_test_id("quote-next").click()
        # Step 5: contact
        page.get_by_label("Full name").fill("Demo Prospect")
        page.get_by_label("Phone").fill("+1-555-010-2400")
        page.get_by_label("Email").fill("prospect@example.com")
        page.get_by_test_id("quote-submit").click()
        page.wait_for_selector("text=Request received", timeout=5000)
        assert page.get_by_text("Reference").count() > 0, "no reference number in success state"
    return run


def quote_validation_failure(page):
    def run():
        page.goto(BASE + "/quote", wait_until="networkidle")
        # Try to advance without selecting a service -> inline error, no silent pass
        page.get_by_test_id("quote-next").click()
        page.wait_for_selector("[role='alert']", timeout=3000)
        assert page.locator("[role='alert']").first.is_visible(), "validation error not shown"
    return run


def booking_flow(page):
    def run():
        page.goto(BASE + "/book", wait_until="networkidle")
        # Scope to the booking form: footer nav is also labelled "Footer services"
        # but get_by_label("Service") would ambiguously match it — use main landmark.
        form = page.get_by_role("main").locator("form")
        form.get_by_label("Service").select_option(index=1)
        # Wait for demo availability slots to load
        page.wait_for_selector("[data-testid^='booking-slot-']", timeout=8000)
        page.locator("[data-testid^='booking-slot-']").first.check()
        form.get_by_label("Full name").fill("Demo Customer")
        form.get_by_label("Phone").fill("+1-555-010-2400")
        page.get_by_test_id("booking-confirm").click()
        page.wait_for_url("**/book/confirmed", timeout=8000)
        # Verify the confirmation state actually rendered with booking details
        # (proves session handoff worked), not just generic page text.
        page.wait_for_selector("text=Reference", timeout=5000)
        assert page.get_by_text("You're booked").count() > 0, "confirmation heading missing"
    return run


def booking_missing_field(page):
    def run():
        page.goto(BASE + "/book", wait_until="networkidle")
        form = page.get_by_role("main").locator("form")
        form.get_by_label("Service").select_option(index=1)
        page.wait_for_selector("[data-testid^='booking-slot-']", timeout=8000)
        page.locator("[data-testid^='booking-slot-']").first.check()
        # No name/phone -> submit must stay disabled (guard), never silently fail
        assert page.get_by_test_id("booking-confirm").is_disabled(), "confirm enabled with missing fields"
    return run


def fresh_page(browser, w, h):
    """New tab => clean sessionStorage => deterministic first-run flows."""
    ctx = browser.new_context(viewport={"width": w, "height": h})
    return ctx.new_page()


def contact_flow(page):
    def run():
        page.goto(BASE + "/contact", wait_until="networkidle")
        page.get_by_label("Name").fill("Demo Visitor")
        page.get_by_label("Phone").fill("+1-555-010-2400")
        page.get_by_label("Email").fill("visitor@example.com")
        page.get_by_label("How can we help?").fill("I would like a maintenance plan quote for a two-system home.")
        page.get_by_test_id("contact-submit").click()
        page.wait_for_selector("text=Message received", timeout=5000)
    return run


def contact_validation(page):
    def run():
        page.goto(BASE + "/contact", wait_until="networkidle")
        page.get_by_test_id("contact-submit").click()
        page.wait_for_selector("[role='alert']", timeout=3000)
    return run


def emergency_flow(page):
    def run():
        page.goto(BASE + "/emergency", wait_until="networkidle")
        # Dominant call CTA exists
        call = page.get_by_role("link", name="Call Now")
        assert call.count() > 0, "Call Now CTA missing"
        assert call.first.get_attribute("href").startswith("tel:"), "Call Now not tel: link"
        # Short request path
        page.get_by_label("What's happening?").fill("Water is pouring from a pipe under the kitchen sink.")
        page.get_by_label("Callback phone").fill("+1-555-010-2400")
        page.get_by_role("button", name="Request Emergency Help").click()
        page.wait_for_selector("text=Priority request received", timeout=5000)
    return run


def emergency_validation(page):
    def run():
        page.goto(BASE + "/emergency", wait_until="networkidle")
        page.get_by_role("button", name="Request Emergency Help").click()
        page.wait_for_selector("[role='alert']", timeout=3000)
    return run


def demo_request_flow(page):
    def run():
        page.goto(BASE + "/demo-request", wait_until="networkidle")
        # Enabled form must render (not the disabled fallback)
        assert page.get_by_role("heading", name="Want this for your business?").count() > 0, \
            "demo-request rendered disabled fallback"
        page.get_by_label("Business name").fill("Demo Family HVAC")
        page.get_by_label("Industry").select_option("HVAC")
        page.get_by_label("City / Country").fill("Austin, US")
        page.get_by_label("Current website (optional)").fill("example.com")
        page.get_by_label("Phone").fill("+1-555-010-2400")
        page.get_by_label("Email").fill("owner@example.com")
        page.get_by_label("Main services (optional)").fill("AC repair, water heaters")
        page.get_by_test_id("demo-request-submit").click()
        page.wait_for_selector("text=Request received", timeout=5000)
        txt = page.inner_text("body")
        assert "not sent to a real CRM" in txt, "success state missing honest demo wording"
    return run


def demo_request_validation(page):
    def run():
        page.goto(BASE + "/demo-request", wait_until="networkidle")
        page.get_by_label("Email").fill("not-an-email")
        page.get_by_test_id("demo-request-submit").click()
        page.wait_for_selector("[role='alert']", timeout=3000)
        assert page.get_by_text("Enter a valid email address").count() > 0, "email error not surfaced"
    return run


def not_found_page(page):
    def run():
        page.goto(BASE + "/definitely-not-a-page", wait_until="networkidle")
        body = page.inner_text("body")
        assert "404" in body or "not found" in body.lower(), "404 page not rendered"
    return run


VIEWPORTS = [(375, 812), (390, 844), (430, 932), (1280, 800)]

# Flows that depend on clean first-run state (quote session persistence,
# booking guards) run in their own fresh tab so prior steps cannot leak.
STATEFUL_BUILDERS = {
    "quote flow": quote_flow,
    "quote validation": quote_validation_failure,
    "booking flow": booking_flow,
    "booking guard": booking_missing_field,
}

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w, h in VIEWPORTS:
        tag = f"{w}x{h}"
        print(f"\n== {tag} ==")
        errors = []
        # Stateful flows: fresh context per flow => clean sessionStorage.
        for name, builder in STATEFUL_BUILDERS.items():
            fp = fresh_page(browser, w, h)
            try:
                builder(fp)()
                print(f"  ok  {tag} {name}")
            except Exception as e:
                problems.append(f"{tag} {name}: {e}")
                print(f"FAIL  {tag} {name}: {e}")
            finally:
                fp.close()
        # Shared-tab flows (no cross-state dependency).
        page = browser.new_page(viewport={"width": w, "height": h})
        page.on("console", lambda m, errs=errors: errs.append(m.text) if m.type == "error" else None)
        check(f"{tag} contact flow", contact_flow(page))
        check(f"{tag} contact validation", contact_validation(page))
        check(f"{tag} emergency flow", emergency_flow(page))
        check(f"{tag} emergency validation", emergency_validation(page))
        check(f"{tag} demo-request flow", demo_request_flow(page))
        check(f"{tag} demo-request validation", demo_request_validation(page))
        check(f"{tag} 404", not_found_page(page))
        overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        if overflow > 1:
            problems.append(f"{tag} OVERFLOW after flows: {overflow}px")
        real_errors = [e for e in errors if "favicon" not in e.lower()]
        if real_errors:
            problems.append(f"{tag} CONSOLE ERRORS: {real_errors[:3]}")
        page.close()
    browser.close()

if problems:
    print("\n".join(["", "PROBLEMS:"] + problems))
    sys.exit(1)
print("\nInteractive flows OK — quote, booking, contact, emergency, demo-request, 404.")
