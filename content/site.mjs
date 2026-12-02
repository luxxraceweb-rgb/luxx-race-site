// Luxx Race — site-wide facts. Everything here came from the current luxxrace.com
// (contact page, services page, footer) unless marked REVIEW.

export const site = {
  name: 'Luxx Race',
  origin: 'https://luxxrace.com',          // canonical host, also used in sitemap + schema
  // Keep false until luxxrace.com points at this site (see LAUNCH.md). While false every page is
  // noindex, robots.txt disallows everything, and vercel.json sends X-Robots-Tag.
  allowIndexing: false,
  // Optional GA4 measurement id (G-XXXXXXX). Empty = no Google tag; Vercel Web Analytics always runs.
  gaId: (globalThis.process && process.env.GA_ID) || '',
  phone: '(214) 305-6153',
  phoneHref: 'tel:+12143056153',
  phoneDashed: '214-305-6153',
  email: 'sales@luxxrace.com',
  // REVIEW: the contact page says "Ste. 19", the old Shopify privacy policy says "ste 4a".
  address: { street: '17811 Davenport Rd. Ste. 19', city: 'Dallas', region: 'TX', zip: '75252', country: 'US' },
  hours: [
    { label: 'Monday–Friday', value: '11 AM – 6 PM', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '18:00' },
    { label: 'Saturday', value: 'Appointment only' },
    { label: 'Sunday', value: 'Closed' },
  ],
  social: {
    instagram: 'https://instagram.com/luxxrace',
    youtube: 'https://www.youtube.com/channel/UCTpRs0PiMvQoDOLkwVa_Nmg',
  },
  tagline: 'High-performance automotive modifications & custom builds',
  description: 'Luxx Race is a Dallas, TX performance shop: engine builds, forced induction, fuel systems, dyno tuning and custom builds for Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac.',
};

export const PLATFORMS = [
  { id: 'corvette', name: 'Corvette', gens: 'C5 • C6 • C7', desc: 'Performance upgrades, forced induction, fueling, engine builds, and tuning tailored to your setup.' },
  { id: 'ctsv', name: 'CTS-V', gens: 'V1 • V2 • V3', desc: 'Boosted performance work, drivability refinement, cooling + reliability, and custom calibration strategies.' },
  { id: 'camaro', name: 'Camaro', gens: 'Gen 4 • Gen 5 • Gen 6', desc: 'Cam/valvetrain, fueling, forced induction, and power-focused builds built for the street and the track.' },
  { id: 'mustang', name: 'Mustang', gens: 'S197 • S550 • S650 • Shelby GT350 • Shelby GT500', desc: 'Power builds built around proven combinations—boost, fueling, and tuning with a reliability-first approach.' },
  { id: 'viper', name: 'Viper', gens: 'Gen 5', desc: 'High-performance builds, fueling support, diagnostics, and calibration for serious setups.' },
  { id: 'pontiac', name: 'Pontiac', gens: 'Gen 4 Trans Am • G8', desc: 'Gen 4 Trans Am & G8 performance support—build planning, installs, diagnostics, and tuning guidance.' },
];

// Home page service cards (luxxrace.com home, "Performance Services").
export const HOME_SERVICES = [
  ['Engine Builds & Internal Upgrades', 'Short blocks, long blocks, forged internals, and complete engine build solutions.'],
  ['Camshafts & Valvetrain', 'Camshaft upgrades, valvetrain components, and supporting modifications.'],
  ['Cylinder Heads & Top-End', 'Cylinder head replacement, porting solutions, gaskets, and top-end refreshes.'],
  ['Forced Induction', 'Superchargers, turbo systems, and complete boosted performance setups.'],
  ['Drivetrain & Power Transfer', 'Clutches, torque converters, transmissions, and driveline upgrades.'],
  ['Custom Tuning & Calibration', 'Street, track, and performance-driven tuning calibrated for your setup.'],
  ['Exhaust Systems', 'Headers, mid-pipes, cat-back systems, and custom exhaust solutions.'],
  ['Fuel System Upgrades', 'Pumps, injectors, lines, regulators, and complete fuel system solutions.'],
  ['Cooling & Reliability', 'Heat exchangers, oil cooling, and reliability upgrades for hard-driven cars.'],
  ['Suspension & Handling', 'Street and track suspension setups built for control and confidence.'],
].map(([title, desc], i) => ({ code: 'S-' + String(i + 1).padStart(2, '0'), title, desc }));

// Services page (luxxrace.com/pages/performance-service).
export const SERVICES = [
  { lead: 'Diagnose', title: 'Performance Diagnostics & Troubleshooting', desc: 'Misfires, fueling issues, boost problems, poor drivability, and hard-to-solve issues.', items: ['Check engine light diagnostics', 'Fuel system + sensor verification', 'Forced induction troubleshooting', 'Baseline health checks before power'] },
  { lead: 'Build', title: 'Engine Builds & Major Mechanical', desc: 'Short blocks, long blocks, and power-focused internal upgrades built around your goals.', items: ['Short/long block engine builds', 'Supporting oiling + cooling modifications', 'Break-in strategy + validation', 'Goal-based planning (street/track)'] },
  { lead: 'Build', title: 'Camshaft & Valvetrain Upgrades', desc: 'Streetable power with the right supporting parts, clearances, and calibration.', items: ['Cam installs + valvetrain setups', 'Valve springs / lifters / pushrods', 'Cylinder head upgrades (as needed)', 'Supporting hardware + tuning'] },
  { lead: 'Boost', title: 'Supercharger & Turbo Installs', desc: 'Forced induction builds approached as complete systems—air, fuel, spark, cooling, and control.', items: ['Supercharger installs & upgrades', 'Turbo system installs & refinement', 'Boost control + plumbing', 'Intercooling + heat management'] },
  { lead: 'Fuel', title: 'Fuel System Upgrades', desc: 'Stable fueling for your power goal—built for consistency, safety, and reliability.', items: ['Low-side & high-side fuel upgrades', 'Injectors / pumps / controllers', 'E85 / flex fuel strategies', 'Electrical & safety considerations'] },
  { lead: 'Tune', title: 'Dyno Tuning & Calibration', desc: 'Calibration that drives clean, runs safe, and delivers repeatable performance.', items: ['N/A & forced induction tuning', 'Flex fuel / E85 strategies', 'Drivability + safety optimization', 'Post-install verification'] },
].map((s, i) => ({ ...s, code: 'S-' + String(i + 1).padStart(2, '0') }));

export const GOALS = [
  { q: 'I want more power without sacrificing drivability.', a: 'We build around usable power, clean integration, and calibration that keeps the car reliable.' },
  { q: 'My car has issues—misfires, fueling, boost, or drivability.', a: 'We diagnose root cause first, correct the system, then plan performance from a known-good baseline.' },
  { q: 'I’m ready for a cam / boost / fueling / engine build.', a: 'We build a full plan that includes the supporting mods needed for repeatable performance and longevity.' },
];

// REVIEW: the live FAQ answers are hidden behind accordions; these are the answers from the approved design.
export const FAQ = [
  { q: 'Can you tune my car after a cam / turbo / supercharger install?', a: 'Yes. Proper calibration is critical after airflow and fueling changes. We focus on drivability, safety, and repeatable performance.' },
  { q: 'Do you offer fixed “packages” or price lists?', a: 'Most builds are custom—based on your platform, current setup, and goals. We provide a clear plan and recommendations after an initial evaluation.' },
  { q: 'What platforms do you specialize in?', a: 'Corvette, CTS-V, Camaro, Mustang, Viper, and Pontiac performance.' },
];

export const REVIEWS = [
  'Randy and Andy are clear and concise on what will have the best results.',
  'You can’t go wrong with Luxx Race.',
  'I 100% recommend. I will be coming back for the next upgrades. Thanks again, Luxx Race!',
  'Luxx Race is a serious shop and Randy is a pro.',
];

// Shop categories = the 16 old Shopify collections (frontpage / exhaust-mufflers-tips fold into these).
// REVIEW: Shopify had no collection copy, so the intros below are new, short and factual.
export const CATEGORIES = [
  { id: 'air-intakes', name: 'Air Intakes', intro: 'Cold air intakes and induction upgrades matched to your platform—installed, and tuned when the kit calls for it.' },
  { id: 'body-aero', name: 'Body / Aero', intro: 'Splitters, spoilers, hoods and aero parts for street and track builds.' },
  { id: 'driveline', name: 'Driveline', intro: 'Clutches, flywheels, torque converters, axles, driveshafts and differentials built to hold the power you are making.' },
  { id: 'electronics', name: 'Electronics', intro: 'Tuning hardware, gauges, sensors, controllers and lighting upgrades.' },
  { id: 'engine', name: 'Engine', intro: 'Camshafts, valvetrain, cylinder heads, internals and complete engine build components.' },
  { id: 'exhaust', name: 'Exhaust', intro: 'Headers, mid-pipes, cat-backs, mufflers and tips—sourced, fitted and tuned for your car.' },
  { id: 'fuel-system', name: 'Fuel System', intro: 'Pumps, injectors, lines, regulators and flex-fuel / E85 components sized for your power goal.' },
  { id: 'suspension', name: 'Suspension', intro: 'Coilovers, springs, sway bars and handling parts for street and track setups.' },
  { id: 'supercharger', name: 'Supercharger', intro: 'Supercharger kits, pulleys, heat exchangers and supporting parts, installed as a complete system.' },
  { id: 'turbocharger', name: 'Turbocharger', intro: 'Turbo kits, boost control and intercooling for forced-induction builds.' },
  { id: 'tires', name: 'Tires', intro: 'Street and track tires for high-horsepower cars.' },
  { id: 'wheels', name: 'Wheels', intro: 'Performance wheels sized and fitted for your platform.' },
  { id: 'accessories', name: 'Accessories', intro: 'Shop accessories, detailing and small upgrades.' },
  { id: 'apparel', name: 'Apparel', intro: 'Luxx Race logo T-shirts and shop gear.' },
];

export const FORM_TYPES = [
  { id: 'quote', name: 'Request a quote', intro: 'Tell us the car and the goal. We reply with a plan and a quote range within one business day.', cta: 'Send quote request' },
  { id: 'consult', name: 'Book consultation', intro: 'Pick a day and time that works and we will confirm by phone or email.', cta: 'Request consultation' },
  { id: 'contact', name: 'General question', intro: 'Questions about parts, fitment, scheduling or anything else.', cta: 'Send message' },
];
