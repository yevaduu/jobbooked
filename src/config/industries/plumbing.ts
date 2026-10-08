import type { IndustryPack } from "./pack";

/** DEMO Plumbing industry pack (Phase 5D) — config/content only. */
export const plumbingPack: IndustryPack = {
  id: "plumbing",
  label: "Plumbing",
  vocabulary: { technician: "licensed plumber", system: "plumbing system" },
  heroCopy: {
    eyebrow: "LOCAL HOME SERVICE",
    headline: "Leaks, clogs and no-hot-water days — handled.",
    supporting: "Demo copy for the plumbing vertical using the same conversion engine.",
  },
  faq: [
    { question: "Can you find hidden leaks?", answer: "Leak detection comes before demolition — we locate the actual failure point first." },
    { question: "Do you offer emergency visits?", answer: "Emergency availability depends on what the company verifies in its configuration; unverified hours are never claimed." },
  ],
  services: [
  {
    slug: "plumbing-repair",
    name: "Plumbing Repair",
    icon: "plumbing",
    industry: "plumbing",
    shortDescription: "Repairs for leaks, failing fixtures and broken supply lines.",
    problem:
      "A slow leak becomes water damage fast. Dripping faucets, running toilets and low pressure are usually small repairs today and major ones next month.",
    solution:
      "We locate the actual failure — not just the visible symptom — then present repair options before touching anything. Standard fixture repairs are typically completed in one visit.",
    expectations: ["Leak detection before demolition", "Shutoff points identified and labeled", "Fixture cleanup after work"],
    process: [
      { title: "Describe the issue", detail: "Where, how long, getting worse?" },
      { title: "Locate & explain", detail: "Root cause found and shown to you." },
      { title: "Repair", detail: "Approved work completed and tested." },
    ],
    faq: [{ question: "Can I wait on a slow drip?", answer: "Drips rarely improve alone; they quietly raise bills and can damage fittings. Early repair is usually the cheaper path." }],
    related: ["leak-repair", "drain-cleaning", "emergency-plumbing"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "emergency-plumbing",
    name: "Emergency Plumbing",
    icon: "bolt",
    industry: "plumbing",
    shortDescription: "Burst pipes, floods and sewage backups get priority handling.",
    problem:
      "Active water is a countdown, not an inconvenience. Every minute of a burst line multiplies damage to floors, walls and belongings.",
    solution:
      "Emergency requests route to the priority queue with clear next steps while you wait — where your main shutoff is, what to photograph for insurance, and what not to touch.",
    expectations: ["Priority dispatch when crews are available", "Immediate phone guidance on shutoffs", "Damage-limitation advice during transit"],
    process: [
      { title: "Call first", detail: "Talk to us while preparing the site." },
      { title: "Stop the water", detail: "Guided shutoff if you haven't found it." },
      { title: "Priority repair", detail: "Crew dispatched from the emergency queue." },
    ],
    faq: [{ question: "What do I do right now?", answer: "Shut off the main water valve, then call. Availability for after-hours response depends on the company's verified hours — this demo does not claim any." }],
    related: ["burst-pipe", "water-heater", "drain-cleaning"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    icon: "wrench",
    industry: "plumbing",
    shortDescription: "Clear stubborn clogs and diagnose recurring drainage problems.",
    problem:
      "Store-bought chemicals corrode pipes and rarely clear real blockages. Recurring clogs usually signal a deeper issue in the line.",
    solution:
      "Mechanical clearing with proper equipment, plus camera inspection when blockages repeat — so you learn whether it's grease, roots, or a collapsed section before paying twice.",
    expectations: ["Water-tested flow after clearing", "Camera findings shared when used", "Honest advice on recurring issues"],
    process: [
      { title: "Identify the line", detail: "Single fixture or whole-home symptom." },
      { title: "Clear & test", detail: "Mechanical cleaning, flow verified." },
      { title: "Diagnose repeats", detail: "Camera inspection if clogs return." },
    ],
    faq: [{ question: "Why does my drain clog again?", answer: "Repeats usually mean partial blockage or line damage upstream — a camera check answers definitively." }],
    related: ["plumbing-repair", "sewer-line", "emergency-plumbing"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "water-heater",
    name: "Water Heater Service",
    icon: "water-heater",
    industry: "plumbing",
    shortDescription: "Repair, replace and maintain tank and tankless water heaters.",
    problem:
      "No hot water arrives at the worst possible moment. Rusty water, pilot failures and strange noises all precede predictable end-of-life stages.",
    solution:
      "Same-day assessment when possible, honest repair-versus-replace guidance based on age and condition, and professional installation with code-compliant venting and safety devices.",
    expectations: ["Age and condition documented", "Replacement options explained", "Old unit hauled away"],
    process: [
      { title: "Symptom check", detail: "Temperature, discoloration, noise, leaks." },
      { title: "Decision support", detail: "Repair vs replace with reasoning." },
      { title: "Service or install", detail: "Completed and tested same visit where possible." },
    ],
    faq: [{ question: "How long do water heaters last?", answer: "Commonly 8–12 years for tanks depending on water quality; condition beats calendar age." }],
    related: ["plumbing-repair", "leak-repair", "emergency-plumbing"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "leak-repair",
    name: "Leak Detection & Repair",
    icon: "search",
    industry: "plumbing",
    shortDescription: "Find hidden leaks before they find your walls.",
    problem:
      "Leaks behind walls and under slabs show up late — as stains, warm floors or unexplained bill spikes — after damage is done.",
    solution:
      "Non-invasive detection methods narrow the location before any opening is made, then targeted repair with minimal disruption to finishes.",
    expectations: ["Detection before demolition", "Minimal-access repair strategy", "Bill-spike investigation included"],
    process: [
      { title: "Evidence review", detail: "Stains, meter behavior, sound clues." },
      { title: "Precise location", detail: "Non-invasive methods first." },
      { title: "Targeted repair", detail: "Open only what must be opened." },
    ],
    faq: [{ question: "My water bill jumped — is that a leak?", answer: "Often yes, once usage changes are ruled out. The meter spin test with everything off is a quick first check." }],
    related: ["plumbing-repair", "burst-pipe", "water-heater"],
    emergencyEligible: true,
    featuredOnHome: false,
  },
  {
    slug: "burst-pipe",
    name: "Burst Pipe Repair",
    icon: "shield",
    industry: "plumbing",
    shortDescription: "Rapid containment and permanent repair for failed pipes.",
    problem:
      "Freeze events, pressure spikes and corrosion cause sudden failures that flood fast. Temporary patches often fail again within weeks.",
    solution:
      "Containment first, then a permanent repair sized and material-matched to the existing system — including freeze-protection advice when relevant.",
    expectations: ["Containment before cosmetic concerns", "Permanent repair, not a patch", "Prevention guidance included"],
    process: [
      { title: "Contain", detail: "Isolate section, protect the space." },
      { title: "Assess cause", detail: "Freeze, corrosion or pressure." },
      { title: "Permanently repair", detail: "Matched materials, tested joints." },
    ],
    faq: [{ question: "Will it happen again?", answer: "Addressing the root cause — insulation, pressure regulation or material upgrade — is what prevents repeats." }],
    related: ["emergency-plumbing", "leak-repair", "plumbing-repair"],
    emergencyEligible: true,
    featuredOnHome: false,
  },
  {
    slug: "sewer-line",
    name: "Sewer Line Service",
    icon: "truck",
    industry: "plumbing",
    shortDescription: "Camera diagnosis, cleaning and repair for main sewer lines.",
    problem:
      "Sewer odors, multiple slow drains and gurgling toilets point to main-line trouble — the most expensive category to ignore.",
    solution:
      "Camera-first diagnosis shows exactly what's inside the line — roots, bellies, offsets — before recommending cleaning versus repair versus replacement.",
    expectations: ["Camera footage reviewed with you", "Options ranked by evidence", "Hygiene-focused work practices"],
    process: [
      { title: "Symptom mapping", detail: "Which fixtures, which direction." },
      { title: "Camera inspection", detail: "Findings recorded and shown." },
      { title: "Evidence-based fix", detail: "Clean, spot-repair or replace." },
    ],
    faq: [{ question: "Do I need a full replacement?", answer: "Not always — many lines respond to targeted cleaning or spot repair. The camera decides, not the sales pitch." }],
    related: ["drain-cleaning", "emergency-plumbing"],
    emergencyEligible: true,
    featuredOnHome: false,
  },
  {
    slug: "maintenance-plumbing",
    name: "Plumbing Maintenance",
    icon: "toolbox",
    industry: "plumbing",
    shortDescription: "Annual checks that keep leaks, drains and heaters predictable.",
    problem:
      "Plumbing failures cluster around ignored small signs: weeping valves, aging supply lines and sediment-heavy heaters.",
    solution:
      "A documented inspection of valves, connections, drainage and water heater condition, with a prioritized list of anything worth addressing early.",
    expectations: ["Written condition report", "Photo documentation of concerns", "No surprise recommendations"],
    process: [
      { title: "Full walkthrough", detail: "Every fixture and access point." },
      { title: "Condition report", detail: "Prioritized, photographed." },
      { title: "Plan together", detail: "Fix now, monitor, or defer — honestly." },
    ],
    faq: [{ question: "Is maintenance worth it for older homes?", answer: "Especially for older homes — knowing which components are near end-of-life prevents choosing between dinner guests and a flooded kitchen." }],
    related: ["plumbing-repair", "water-heater", "leak-repair"],
    emergencyEligible: false,
    featuredOnHome: true,
  },
],
};
