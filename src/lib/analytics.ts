/** Typed, privacy-aware analytics adapter. Disabled by default via config. */
export type AnalyticsEvent =
  | "QUOTE_START"
  | "QUOTE_STEP_COMPLETE"
  | "QUOTE_SUBMIT"
  | "CALL_CLICK"
  | "BOOK_START"
  | "BOOK_COMPLETE"
  | "EMERGENCY_START"
  | "SERVICE_VIEW"
  | "SERVICE_AREA_VIEW"
  | "DEMO_REQUEST_SUBMIT";

type Adapter = (event: AnalyticsEvent, props?: Record<string, string | number | boolean>) => void;

const consoleAdapter: Adapter = (event, props) => {
  // Dev-only sink; production adapter is configured below.
  if (import.meta.env.DEV) console.debug(`[analytics] ${event}`, props ?? "");
};

let adapter: Adapter = consoleAdapter;

export function configureAnalytics(enabled: boolean, endpoint?: string): void {
  if (!enabled) {
    adapter = () => undefined; // disabled — no tracking at all
    return;
  }
  if (endpoint) {
    adapter = (event, props) => {
      try {
        void fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ event, props, path: window.location.pathname }),
          keepalive: true,
        }).catch(() => undefined);
      } catch {
        /* analytics must never break the page */
      }
    };
  }
}

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>): void {
  adapter(event, props);
}
