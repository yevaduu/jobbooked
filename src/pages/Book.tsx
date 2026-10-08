import { Seo, breadcrumbJsonLd } from "../lib/seo";
import BookingForm from "../components/conversion/BookingForm";
import { siteConfig } from "../config/active";

export default function Book() {
  if (!siteConfig.booking.enabled) {
    return (
      <section className="section">
        <div className="container-page text-center">
          <h1 className="text-3xl font-extrabold">Online booking unavailable</h1>
          <p className="mt-3 text-muted">Please call {siteConfig.business.phone} to schedule a visit.</p>
        </div>
      </section>
    );
  }
  return (
    <>
      <Seo
        title="Book Service Online"
        description="Pick a service and arrival window and confirm in seconds. Demo booking adapter — future-ready for ServiceTitan or Housecall Pro."
        path="/book"
        jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Book", path: "/book" }])]}
      />
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Scheduling</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Book a visit that fits your day</h1>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Arrival windows, not vague “sometime today”. The booking layer is provider-independent: today it runs on the demo
              adapter; production installs connect the company's real scheduling system through the same interface.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              {[
                "Choose service → pick window → confirm",
                "Confirmation reference provided immediately",
                "Call option always visible for urgency",
              ].map((t) => (
                <li key={t} className="flex gap-2.5"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-pill bg-accent" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
