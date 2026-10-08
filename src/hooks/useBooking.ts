import { useCallback, useMemo, useState } from "react";

/** Provider-independent booking adapter contract. */
export interface BookingSlot {
  date: string; // ISO yyyy-mm-dd
  window: string;
}

export interface BookingAdapter {
  id: string;
  /** Return available slots given a service slug and preferred start offset. */
  availability(serviceSlug: string, fromDate: Date): Promise<BookingSlot[]>;
  reserve(slot: BookingSlot, customer: { name: string; phone: string }): Promise<{ ok: boolean; ref: string }>;
}

/** DEMO provider — generates deterministic slots from config. No real scheduling system attached. */
export const demoBookingProvider: BookingAdapter = {
  id: "demo",
  async availability(serviceSlug, fromDate) {
    void serviceSlug;
    await new Promise((r) => setTimeout(r, 350));
    const windows = ["8am – 10am", "10am – 12pm", "1pm – 3pm", "3pm – 5pm"];
    const out: BookingSlot[] = [];
    const d = new Date(fromDate);
    d.setDate(d.getDate() + 1);
    let added = 0;
    while (added < 6) {
      const day = d.getDay();
      if (day !== 0) {
        for (const w of windows.slice(added % 2 === 0 ? 0 : 1)) {
          if (out.length >= 6) break;
          out.push({ date: d.toISOString().slice(0, 10), window: w });
        }
      }
      d.setDate(d.getDate() + 1);
      added++;
    }
    return out;
  },
  async reserve(slot, customer) {
    void slot; void customer;
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, ref: `BK-${Math.random().toString(36).slice(2, 8).toUpperCase()}` };
  },
};

// Registry for future adapters (ServiceTitan, Housecall Pro, …).
const registry: Record<string, BookingAdapter> = { demo: demoBookingProvider };
export function registerBookingAdapter(a: BookingAdapter) { registry[a.id] = a; }

export function useBooking(providerId: string, serviceSlug: string | null) {
  const adapter = useMemo(() => registry[providerId] ?? demoBookingProvider, [providerId]);
  const [slots, setSlots] = useState<BookingSlot[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!serviceSlug) return;
    setLoading(true);
    setError(null);
    adapter
      .availability(serviceSlug, new Date())
      .then(setSlots)
      .catch(() => setError("Could not load availability. Please try again or call instead."))
      .finally(() => setLoading(false));
  }, [adapter, serviceSlug]);

  const reserve = useCallback(
    (slot: BookingSlot, customer: { name: string; phone: string }) => adapter.reserve(slot, customer),
    [adapter],
  );

  return { slots, loading, error, load, reserve, adapterId: adapter.id };
}
