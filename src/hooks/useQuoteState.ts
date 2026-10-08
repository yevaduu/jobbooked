import { useCallback, useEffect, useState } from "react";
import type { QuoteState, QuoteUrgency } from "../types";
import { loadSession, saveSession, clearSession } from "../lib/session";

export const QUOTE_STEPS = ["Service", "Problem", "Urgency", "Location", "Contact"] as const;
const KEY = "jb-quote-state";

export const initialQuote: QuoteState = {
  step: 0,
  serviceSlug: null,
  description: "",
  urgency: null,
  areaSlug: null,
  name: "",
  phone: "",
  email: "",
  photoName: null,
  submitted: false,
};

export function useQuoteState() {
  const [state, setState] = useState<QuoteState>(() => loadSession(KEY, initialQuote));

  useEffect(() => {
    saveSession(KEY, state);
  }, [state]);

  const patch = useCallback((p: Partial<QuoteState>) => setState((s) => ({ ...s, ...p })), []);
  const goto = useCallback((step: number) => patch({ step: Math.max(0, Math.min(QUOTE_STEPS.length - 1, step)) }), [patch]);
  const reset = useCallback(() => {
    clearSession(KEY);
    setState(initialQuote);
  }, []);

  return { state, patch, goto, reset, setUrgency: (u: QuoteUrgency | null) => patch({ urgency: u }) };
}
