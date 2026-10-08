import type { IndustryPack } from "./pack";

/** DEMO HVAC industry pack (Phase 5D) — config/content only. Core components never change.
 *  Generic, realistic descriptions. No invented credentials or pricing. */
export const hvacPack: IndustryPack = {
  id: "hvac",
  label: "HVAC",
  vocabulary: { technician: "HVAC technician", system: "heating & cooling system" },
  heroCopy: {
    eyebrow: "LOCAL HOME SERVICE",
    headline: "Fast help. Clear next steps. Less hassle.",
    supporting:
      "A polished demo experience showing how a modern HVAC and plumbing company can turn local visitors into calls, quote requests and booked appointments.",
  },
  faq: [
    { question: "Do you charge for diagnostics?", answer: "Diagnostic fees vary by company; this demo configuration does not publish prices. Ask during booking for current terms." },
    { question: "How quickly can someone come out?", answer: "Response windows depend on the schedule the company configures — shown live in the booking flow, never guessed." },
  ],
  services: [
  {
    slug: "ac-repair",
    name: "AC Repair",
    icon: "hvac",
    industry: "hvac",
    shortDescription: "Fast diagnosis and repair for cooling systems that stopped cooling.",
    problem:
      "When the air conditioning stops on a hot day, the house heats up quickly and comfort is gone before you know what caused it. Uneven cooling, strange noises or weak airflow usually point to a specific failing component.",
    solution:
      "A structured diagnostic first: we check airflow, refrigerant-side performance, electrical controls and the thermostat before recommending any repair. You get a clear explanation of what failed, why, and what your repair options cost in ranges — no guesswork repairs.",
    expectations: [
      "Licensed technician arrives in a marked vehicle with photo ID",
      "Diagnostic findings explained before any work begins",
      "Repair options presented clearly, with your approval required first",
      "Old parts removed and work area left clean",
    ],
    process: [
      { title: "Tell us what's happening", detail: "Describe symptoms — no cooling, noise, smell, short cycling." },
      { title: "Book a diagnostic visit", detail: "Pick an arrival window that fits your day." },
      { title: "Inspection & findings", detail: "Full system check with results explained on site." },
      { title: "Approved repair", detail: "We fix only what you approve, tested before we leave." },
    ],
    faq: [
      { question: "Do you charge for diagnostics?", answer: "Diagnostic fees vary by company; this demo configuration does not publish prices. Ask during booking for current terms." },
      { question: "How long does a typical repair take?", answer: "Most common repairs are completed in a single visit when parts are available." },
    ],
    related: ["heat-pump", "maintenance-hvac", "emergency"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "ac-installation",
    name: "AC Installation",
    icon: "thermostat",
    industry: "hvac",
    shortDescription: "Right-sized new cooling systems installed cleanly and correctly.",
    problem:
      "An undersized system never keeps up; an oversized one cycles constantly and wastes energy. Replacing equipment without proper load calculations locks in discomfort for years.",
    solution:
      "Installation begins with a load assessment and duct review, then a shortlist of equipment matched to your home and budget. The install team handles permits where required, protects your floors and exterior, and walks you through the new system before leaving.",
    expectations: [
      "Load-based equipment recommendation, not a sales quota",
      "Written scope covering removal, installation and startup",
      "Job-site protection and daily cleanup",
      "System walkthrough and registration support",
    ],
    process: [
      { title: "Assessment", detail: "Measurements, duct review and usage patterns." },
      { title: "Recommendation", detail: "Two or three matched options with trade-offs explained." },
      { title: "Scheduled install", detail: "Usually completed in one day for standard replacements." },
      { title: "Startup & walkthrough", detail: "Testing, settings and documentation handed over." },
    ],
    faq: [
      { question: "How fast can an installation be scheduled?", answer: "Lead times vary by season; the booking flow shows currently offered windows." },
      { question: "Do you handle old equipment removal?", answer: "Yes, removal and disposal are included in the written scope." },
    ],
    related: ["ac-replacement", "ac-repair", "heat-pump"],
    emergencyEligible: false,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "ac-replacement",
    name: "AC Replacement",
    icon: "spark",
    industry: "hvac",
    shortDescription: "Replace aging, inefficient cooling with modern high-efficiency equipment.",
    problem:
      "Systems approaching end of life often need repeated repairs, rising bills and dwindling parts availability. Deciding between repair and replacement gets murky without data.",
    solution:
      "We compare continued repair costs against replacement economics honestly, including expected remaining life. If replacement makes sense, you get matched options; if it doesn't, we say so.",
    expectations: [
      "Honest repair-versus-replace comparison",
      "Efficiency ratings explained in plain language",
      "Clear written scope before work starts",
    ],
    process: [
      { title: "Condition check", detail: "Age, performance and repair history reviewed." },
      { title: "Options report", detail: "Keep repairing vs replace, with reasoning." },
      { title: "Replacement install", detail: "Scheduled, protected, tested." },
    ],
    faq: [{ question: "When is replacement better than repair?", answer: "Typically when repair costs approach half of replacement value or the unit is near rated life — assessed case by case." }],
    related: ["ac-installation", "ac-repair", "maintenance-hvac"],
    emergencyEligible: false,
    featuredOnHome: false,
  },
  {
    slug: "heating-repair",
    name: "Heating Repair",
    icon: "bolt",
    industry: "hvac",
    shortDescription: "Furnace and heat-system repairs that restore warmth safely.",
    problem:
      "No heat in cold weather moves quickly from uncomfortable to urgent — frozen pipes and unsafe temporary heating follow. Ignored warning signs like pilot issues or blower noise often end in a full breakdown.",
    solution:
      "Safety-first diagnostics covering ignition, heat exchanger integrity, airflow and controls. Repairs are approved by you before work begins, and safety-critical findings are flagged immediately.",
    expectations: [
      "Combustion and safety checks as part of every visit",
      "Immediate guidance if a safety issue is found",
      "Common repair parts stocked for same-visit fixes",
    ],
    process: [
      { title: "Symptom intake", detail: "Noise, no-ignition, uneven heat — tell us what you see." },
      { title: "Safety inspection", detail: "Heat exchanger, venting, controls checked." },
      { title: "Approved repair", detail: "Fix, test, verify safe operation." },
    ],
    faq: [
      { question: "Is my furnace dangerous if it won't ignite?", answer: "Repeated failed ignition can indicate problems that should be inspected before further use — stop operating and request a visit." },
    ],
    related: ["heat-pump", "maintenance-hvac", "emergency"],
    emergencyEligible: true,
    selectorFeatured: true,
    featuredOnHome: true,
  },
  {
    slug: "heat-pump",
    name: "Heat Pump Service",
    icon: "water-heater",
    industry: "hvac",
    shortDescription: "Install, repair and maintain efficient heat-pump systems.",
    problem:
      "Heat pumps cool and heat with one system, but defrost cycles, refrigerant charge and auxiliary heat behavior confuse many owners — and misdiagnosis is common.",
    solution:
      "Technicians trained on heat-pump specifics: defrost logic, reversing valve behavior and supplemental heat handoff. Service keeps both modes efficient year-round.",
    expectations: ["Both heating and cooling modes verified", "Defrost behavior explained", "Refrigerant-side checks documented"],
    process: [
      { title: "Mode testing", detail: "Heating and cooling performance measured." },
      { title: "Targeted service", detail: "Repairs addressing the actual failure mode." },
    ],
    faq: [{ question: "Why does my heat pump blow cooler air than a furnace?", answer: "Heat pumps deliver lower-temperature, longer-run heat — normal behavior many owners mistake for a fault." }],
    related: ["heating-repair", "ac-repair", "maintenance-hvac"],
    emergencyEligible: true,
    featuredOnHome: false,
  },
  {
    slug: "maintenance-hvac",
    name: "HVAC Maintenance",
    icon: "toolbox",
    industry: "hvac",
    shortDescription: "Seasonal tune-ups that catch small problems before they become emergencies.",
    problem:
      "Most breakdowns trace back to skipped maintenance: dirty coils, worn belts, drifting electrical connections and blocked drainage quietly degrade performance.",
    solution:
      "A documented seasonal tune-up covering cleaning, testing and adjustment, with findings recorded so you always know your system's condition.",
    expectations: ["Written checklist of everything inspected", "Before/after measurements where applicable", "No upsell without evidence"],
    process: [
      { title: "Book a season", detail: "Spring for cooling, fall for heating." },
      { title: "Full tune-up", detail: "Clean, test, adjust, document." },
      { title: "Condition report", detail: "Known issues logged for your records." },
    ],
    faq: [{ question: "How often is maintenance needed?", answer: "Once per season for each mode is a common baseline; age and usage adjust that." }],
    related: ["ac-repair", "heating-repair"],
    emergencyEligible: false,
    selectorFeatured: true,
    featuredOnHome: true,
  },
],
};
