// Keyword guides: one post per target keyword group (keyword plan, 2026-12-08).
// Written for Luxx Race. Shop facts come from content/site.mjs; nothing here claims a dealer
// status, a dyno brand, a price or a result the shop has not confirmed.
// REVIEW with the client before launch, especially the C8, European and exotic posts: the
// shop's listed platforms are Corvette C5–C7, CTS-V, Camaro, Mustang, Viper and Pontiac, so
// those posts invite a conversation instead of promising specific work.
import { site } from './site.mjs';

const a = site.address;
const where = `${a.street}, ${a.city}, ${a.region} ${a.zip}`;
const call = `<a href="${site.phoneHref}">${site.phone}</a>`;
const quote = '<a href="/contact/?type=quote">request a quote</a>';
const consult = '<a href="/contact/?type=consult">book a consultation</a>';
const img = (slug, alt) => ({ src: `/img/blog/${slug}.webp`, w: 1600, h: 900, alt });
// Same day, staggered by the minute, so the order below is the order on the blog.
const at = i => `2026-12-08T${String(9 + Math.floor(i / 6)).padStart(2, '0')}:${String((i % 6) * 10).padStart(2, '0')}:00-06:00`;

const G = [
  // 1 ─ Local performance
  {
    slug: 'performance-shops-dallas',
    title: 'Choosing a Performance Shop in Dallas–Fort Worth',
    tag: 'Local',
    keywords: ['performance shops Dallas', 'DFW performance shop'],
    image: img('performance-shops-dallas', 'Grid of performance parts on black: intake, fender, clutch, tuner, camshaft, headers, fuel rails, injectors, superchargers, turbo, tire and wheel'),
    excerpt: 'What separates a good Dallas performance shop from a parts installer: diagnostics first, a full build plan, in-house tuning and honest answers about your car.',
    body: `
<p>DFW has no shortage of places that will bolt parts onto a car. The hard part is finding a performance shop that treats your car as one system, so the power you pay for is power you can actually use, day after day. This guide covers what to look for, what to ask, and how we work at Luxx Race in North Dallas.</p>
<h2>What a real performance shop does</h2>
<p>A parts installer follows the instructions in the box. A performance shop starts from the result you want and works backward: what the engine, fuel system, cooling, driveline and calibration all need to make that number reliably. In practice that means four things.</p>
<ul>
<li><strong>Diagnostics before power.</strong> Adding boost or cam to a car with a weak fuel pump, a vacuum leak or a tired sensor just makes the problem louder. Every build should start from a known-good baseline.</li>
<li><strong>A written plan.</strong> You should know which parts are going on, why, and what supporting work they need, before anything comes apart.</li>
<li><strong>Tuning under the same roof.</strong> Calibration is where a combination either works or doesn't. When the shop that installs the parts also tunes the car, nobody can blame the other guy.</li>
<li><strong>Straight answers.</strong> A good shop will tell you when a part isn't worth it, or when your goal needs a different approach.</li>
</ul>
<h2>Questions to ask any DFW performance shop</h2>
<ul>
<li>What platforms do you work on most? Experience with your exact engine family matters more than general claims.</li>
<li>Who does the tuning, and is it done in-house?</li>
<li>What supporting modifications does my goal need: fuel, cooling, clutch or converter, axles?</li>
<li>How do you verify the car after the work is done?</li>
<li>Do you sell the parts, or do I source them? Either can work, but you should know who stands behind fitment.</li>
</ul>
<h2>How Luxx Race works</h2>
<p>We're a Dallas performance shop focused on ${['Corvette', 'CTS-V', 'Camaro', 'Mustang', 'Viper'].join(', ')} and Pontiac platforms. Our <a href="/services/">performance services</a> run from diagnostics and troubleshooting through <a href="/blog/ls-engine-builds/">engine builds</a>, <a href="/blog/supercharger-installation-dallas/">supercharger</a> and <a href="/blog/turbo-kit-installation-dallas/">turbo installs</a>, fuel system upgrades and <a href="/blog/dyno-tuning-dallas/">dyno tuning</a>. Every project gets the same process:</p>
<ul>
<li><strong>Talk through the goal.</strong> Street car, weekend track car, highway pulls or drag strip: the right combination depends on how you drive.</li>
<li><strong>Check the car.</strong> We confirm the baseline health of the engine and fuel system before adding power.</li>
<li><strong>Plan the full combination.</strong> Parts plus the supporting mods they need, so you aren't back next month fixing what the first upgrade exposed.</li>
<li><strong>Install, tune and verify.</strong> The car leaves calibrated for the parts on it, and checked.</li>
</ul>
<h2>Where we are</h2>
<p>Luxx Race is at ${where}, in far North Dallas, close to Plano, Richardson, Addison and Carrollton. We're open Monday to Friday 11 AM to 6 PM, and Saturdays by appointment. Call ${call}, ${quote}, or ${consult} to talk through your build.</p>`,
    faq: [
      { q: 'Where is Luxx Race located?', a: `Luxx Race is at ${where}, in far North Dallas near Plano, Richardson and Addison.` },
      { q: 'What cars does Luxx Race work on?', a: 'Our main platforms are Corvette, Cadillac CTS-V, Camaro, Mustang, Viper and Pontiac (Gen 4 Trans Am and G8). Call us about other cars.' },
      { q: 'Do I need an appointment?', a: 'Weekday hours are Monday to Friday, 11 AM to 6 PM. Saturdays are appointment only. We recommend calling or requesting a quote first so we can plan time for your car.' },
    ],
  },

  // 2 ─ Dyno tuning
  {
    slug: 'dyno-tuning-dallas',
    title: 'Dyno Tuning in Dallas: What Custom Tuning Gets You',
    tag: 'Tuning',
    keywords: ['dyno tuning Dallas', 'custom dyno tuning'],
    image: img('dyno-tuning-dallas', 'Aftermarket fuel rails, injector hardware and a throttle body spacer laid out on black'),
    excerpt: 'Custom dyno tuning calibrates your engine for the exact parts on it, under load and with real data. Here is how it works and why it beats an off-the-shelf tune.',
    body: `
<p>Dyno tuning is calibrating an engine's computer while the car runs under load on a chassis dynamometer. Instead of guessing from a street pull or loading a generic file, the tuner sees what the engine is actually doing (air-fuel ratio, timing, knock, boost and temperatures) and adjusts until the car is fast, safe and drives well.</p>
<h2>Custom dyno tuning vs. an off-the-shelf tune</h2>
<p>Handheld "canned" tunes are written for a stock or lightly modified car in average conditions. They're a reasonable starting point for an intake and exhaust. Once you change airflow in a big way, with a camshaft, heads, a <a href="/blog/supercharger-installation-dallas/">supercharger</a>, a <a href="/blog/turbo-kit-installation-dallas/">turbo kit</a> or larger injectors, a generic file can't know what your engine needs.</p>
<ul>
<li><strong>Fuel is measured, not assumed.</strong> Wideband readings across the rev range show exactly where the engine runs rich or lean.</li>
<li><strong>Timing is set for your fuel and boost.</strong> Ignition advance is built up carefully while watching for knock, not copied from someone else's car.</li>
<li><strong>Drivability gets attention.</strong> Idle, cold start, part-throttle and transmission behavior matter on a car you actually drive.</li>
<li><strong>Results are repeatable.</strong> Pulls under controlled conditions show whether a change actually helped.</li>
</ul>
<h2>What happens during a dyno tune</h2>
<ul>
<li><strong>Health check.</strong> Fuel pressure, plugs, leaks, sensors and fluids. A dyno will find a weak part fast, and it's better to find it before power goes up.</li>
<li><strong>Baseline pulls.</strong> Record how the car runs today.</li>
<li><strong>Calibration.</strong> Fuel, timing, airflow and torque management tables are adjusted in steps, with pulls in between.</li>
<li><strong>Verification.</strong> Final pulls plus street-style checks for idle, cruise and part throttle.</li>
</ul>
<h2>Wheel horsepower and dyno numbers</h2>
<p>A chassis dyno measures power at the wheels, which is always lower than the crank rating printed in a brochure because the transmission, driveshaft and axles absorb some of it. Different dyno types and correction factors also read differently. That's why the most useful number is the change measured on the same dyno, not a comparison with a number someone posted online.</p>
<h2>When you need a custom tune</h2>
<p>Plan on a custom tune after a cam swap, cylinder heads, forced induction, larger injectors or a new fuel system, a switch to E85 or flex fuel, or any time a car runs poorly after modifications. See our guide to <a href="/blog/ecu-tuning-dallas/">ECU tuning</a> for what changes inside the calibration itself.</p>
<p>Luxx Race offers dyno tuning and calibration for naturally aspirated and boosted cars, including flex fuel and E85 strategies. Call ${call} or ${quote} with your car and parts list.</p>`,
    faq: [
      { q: 'How much power does a dyno tune add?', a: 'It depends on the parts on the car. On a stock car gains are modest; after a cam, heads or forced induction, a proper custom tune is what lets those parts make their power safely. We would rather show you a measured before-and-after than promise a number.' },
      { q: 'Is a dyno tune better than a handheld tune?', a: 'For a heavily modified car, yes. A custom tune is built from data on your engine, while a handheld file is written for an average car.' },
      { q: 'Can you tune for E85 or flex fuel?', a: 'Yes. Flex fuel and E85 strategies are part of our tuning work, along with the fuel system upgrades they usually need.' },
    ],
  },

  // 3 ─ ECU tuning
  {
    slug: 'ecu-tuning-dallas',
    title: 'ECU Tuning in Dallas: Custom Engine Tuning Explained',
    tag: 'Tuning',
    keywords: ['ECU tuning Dallas', 'custom engine tuning'],
    image: img('ecu-tuning-dallas', 'SCT handheld tuner with OBD-II cable on black'),
    excerpt: 'What ECU tuning actually changes (fuel, spark, airflow, torque limits and transmission) and when your modified car needs custom engine tuning.',
    body: `
<p>Every modern engine is run by a computer, called the ECU, ECM or PCM depending on the manufacturer. It decides how much fuel to inject, when to fire the spark, how much the throttle opens and, on many cars, when the transmission shifts. ECU tuning is rewriting those decisions so the engine is calibrated for the parts and fuel it actually has.</p>
<h2>What gets changed in a custom tune</h2>
<ul>
<li><strong>Fuel tables.</strong> Target air-fuel ratio under load, injector data for larger injectors, and E85 or flex fuel blending.</li>
<li><strong>Ignition timing.</strong> Spark advance across rpm and load, set for your fuel and boost while watching for knock.</li>
<li><strong>Airflow model.</strong> The engine has to know how much air it's breathing. A new intake, cam, heads or blower changes that, and the airflow model must match.</li>
<li><strong>Torque management and limiters.</strong> Factory torque limits, rev limits and speed limiters.</li>
<li><strong>Throttle and drivability.</strong> Pedal response, idle and cold start.</li>
<li><strong>Transmission.</strong> Shift points, firmness and torque converter lockup on automatics.</li>
<li><strong>Boost control.</strong> Wastegate and boost targets on turbo cars.</li>
</ul>
<h2>Custom engine tuning vs. a generic file</h2>
<p>A generic tune assumes a stock or near-stock car. Custom engine tuning starts from your combination and is adjusted from logged data, ideally on a dyno, until it's right. That matters most after big airflow changes: cams, heads, <a href="/shop/supercharger/">superchargers</a>, <a href="/shop/turbocharger/">turbos</a> and <a href="/shop/fuel-system/">fuel system</a> upgrades.</p>
<h2>Locked ECUs on newer cars</h2>
<p>Many late-model cars ship with encrypted or locked controllers. Some need an unlocked or replacement module before they can be tuned at all, and options vary by model year. Tell us the exact year and model when you reach out and we'll tell you what's possible before you buy parts.</p>
<h2>Is ECU tuning safe for my engine?</h2>
<p>A conservative, well-built tune often makes a car smoother and more consistent than stock calibration paired with aftermarket parts. Problems come from aggressive timing, lean fueling or ignoring weak hardware. That's why we check the car's health first and build calibrations for repeatable performance, not one hero pull.</p>
<p>A tune can affect warranty coverage and emissions compliance. Ask about both before you modify a car that's still under warranty or must pass inspection.</p>
<h2>Custom tuning at Luxx Race</h2>
<p>We tune naturally aspirated and forced-induction builds across Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac platforms, for street, track and performance driving. Most tunes are finished on the <a href="/blog/dyno-tuning-dallas/">dyno</a>. Call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'What is the difference between ECU tuning and dyno tuning?', a: 'ECU tuning is changing the engine computer’s calibration. Dyno tuning is doing that calibration while the car runs under load on a dynamometer, so changes are based on measured data.' },
      { q: 'Do I need a tune after an intake and exhaust?', a: 'Not always, but most cars run better with one. After a cam, heads, injectors or forced induction, a custom tune is required.' },
      { q: 'Can every car be tuned?', a: 'No. Some newer cars have locked controllers that need an unlocked or replacement module, and support varies by model year. Ask us about your exact car.' },
    ],
  },

  // 4 ─ Superchargers
  {
    slug: 'supercharger-installation-dallas',
    title: 'Supercharger Installation in Dallas, Whipple Included',
    tag: 'Forced induction',
    keywords: ['supercharger installation Dallas', 'Whipple installation'],
    image: img('supercharger-installation-dallas', 'Polished centrifugal supercharger head unit on black'),
    excerpt: 'Twin-screw, Roots or centrifugal? How a supercharger install should be planned as a complete system, what a Whipple kit involves, and what supporting mods you need.',
    body: `
<p>A supercharger is the most direct way to add a lot of power to a V8. It's also a big change to how the engine breathes, fuels and handles heat. A good supercharger installation treats the blower as one part of a system that includes fuel, spark, cooling, driveline and calibration.</p>
<h2>Types of superchargers</h2>
<ul>
<li><strong>Twin-screw</strong> (Whipple and others). Two meshing rotors compress air inside the case. Boost comes in almost immediately off idle, so the car feels like a much bigger engine everywhere.</li>
<li><strong>Roots-style.</strong> Like twin-screw it's a positive-displacement blower that sits on top of the engine, with strong low-end torque. Many factory supercharged cars use this layout.</li>
<li><strong>Centrifugal.</strong> A belt-driven compressor that looks like a turbocharger. Boost builds with rpm, so the car pulls harder the higher it revs, with a more linear feel down low.</li>
</ul>
<h2>Whipple installation</h2>
<p>Whipple twin-screw kits are a popular choice on Ford Coyote Mustangs, trucks and other V8 platforms because of their low-rpm torque and factory-like packaging. A Whipple installation typically involves:</p>
<ul>
<li>Replacing the intake manifold with the supercharger assembly and an integrated intercooler</li>
<li>Installing a front-mount heat exchanger, a coolant pump and the intercooler plumbing</li>
<li>Upgrading injectors and, depending on the boost level, the fuel pump</li>
<li>Fitting the belt drive, pulleys and tensioner</li>
<li>Calibrating the engine for the new airflow and fuel</li>
</ul>
<p>Exact contents vary by kit and platform. Before you order, we'll confirm what's in the box and what your goal adds.</p>
<h2>Supporting modifications</h2>
<p>The blower is only half the job. Depending on the boost target, plan for:</p>
<ul>
<li><strong>Fuel.</strong> Larger injectors and pump capacity, or E85 support. See <a href="/shop/fuel-system/">fuel system</a> parts.</li>
<li><strong>Heat management.</strong> Intercooler capacity and coolant flow. Our <a href="/blog/zr1-intercooler-pump-not-working/">ZR1 intercooler pump post</a> shows what happens when heat soak sets in.</li>
<li><strong>Driveline.</strong> A clutch or torque converter that holds the torque. See <a href="/shop/driveline/">driveline</a>.</li>
<li><strong>Calibration.</strong> A <a href="/blog/dyno-tuning-dallas/">custom dyno tune</a> for the finished combination.</li>
<li><strong>Engine internals.</strong> Above a certain boost level, forged internals become the safe choice. See <a href="/blog/ls-engine-builds/">engine builds</a>.</li>
</ul>
<h2>Supercharger installs at Luxx Race</h2>
<p>We install and upgrade superchargers on Corvette, CTS-V, Camaro, Mustang and Viper builds, with boost control, intercooling, heat management and tuning done as one plan. Browse <a href="/shop/supercharger/">supercharger kits and parts</a>, call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'Which is better, a twin-screw or a centrifugal supercharger?', a: 'Neither is better for everyone. Twin-screw and Roots blowers make big torque from low rpm; centrifugal blowers build boost with rpm and suit cars that live at high rpm. Your driving style and goal decide.' },
      { q: 'Do you install Whipple superchargers?', a: 'Yes. We install supercharger kits including Whipple, and plan the fuel, cooling, driveline and tuning they need.' },
      { q: 'Does a supercharger need a tune?', a: 'Always. A supercharger changes airflow and fuel demand completely, and the engine must be calibrated for it.' },
    ],
  },

  // 5 ─ Turbochargers
  {
    slug: 'turbo-kit-installation-dallas',
    title: 'Turbo Kit Installation and Twin Turbo Builds in Dallas',
    tag: 'Forced induction',
    keywords: ['turbo kit installation', 'twin turbo installation Dallas'],
    image: img('turbo-kit-installation-dallas', 'Turbocharger with polished compressor housing on black'),
    excerpt: 'Single or twin turbo? What a complete turbo kit installation includes: boost control, intercooling, fuel, oiling and tuning, and how to plan one that lasts.',
    body: `
<p>Turbochargers use exhaust energy that would otherwise go out the tailpipe to drive a compressor. The result can be enormous power from a relatively small package, with boost that can be adjusted. A turbo kit installation is also one of the most involved upgrades you can make, so the plan matters as much as the parts.</p>
<h2>Single turbo vs. twin turbo</h2>
<ul>
<li><strong>Single turbo.</strong> One larger turbo with simpler plumbing. It's often the most cost-effective path to big power, but a large single can be slower to spool.</li>
<li><strong>Twin turbo.</strong> Two smaller turbos, usually one per bank on a V8. They spool faster and package around the engine more symmetrically, at the cost of more plumbing and more parts.</li>
</ul>
<p>Which is right depends on the power goal, how quickly you want boost, the chassis and the budget.</p>
<h2>What a complete turbo kit installation includes</h2>
<ul>
<li><strong>Turbos and manifolds or headers.</strong> Plus the downpipes back to the exhaust.</li>
<li><strong>Wastegates and boost control.</strong> These decide how much boost you make and how reliably.</li>
<li><strong>Blow-off or bypass valves.</strong> They protect the compressor when the throttle closes.</li>
<li><strong>Intercooler and charge piping.</strong> Cooler air is denser and less prone to knock.</li>
<li><strong>Oil feed and drain lines.</strong> Turbos live on clean oil, and a bad drain is a common failure.</li>
<li><strong>Fuel system upgrades.</strong> Injectors and pumps sized for the power goal.</li>
<li><strong>Calibration.</strong> Custom <a href="/blog/ecu-tuning-dallas/">engine tuning</a>, including boost control strategy.</li>
</ul>
<h2>Plan for heat and reliability</h2>
<p>Turbo cars make a lot of heat under the hood. Plan heat shielding, wiring and line routing, and cooling capacity from the start. On high-boost builds, the engine itself may need forged internals and upgraded head studs or gaskets. See our <a href="/blog/ls-engine-builds/">engine builds guide</a>.</p>
<h2>Twin turbo installation in Dallas</h2>
<p>Luxx Race installs and refines turbo systems on our core platforms, approaching every forced-induction build as a complete system: air, fuel, spark, cooling and control. We plan supporting mods up front, then finish with <a href="/blog/dyno-tuning-dallas/">dyno tuning</a>. Browse <a href="/shop/turbocharger/">turbo kits and parts</a>, call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'Is a twin turbo better than a single turbo?', a: 'Twins usually spool faster and package better on a V8; a single is simpler and often cheaper for the same peak power. The right choice depends on your goal and chassis.' },
      { q: 'What supporting mods does a turbo kit need?', a: 'At minimum fuel system upgrades, an intercooler, proper oil feed and drain, boost control and a custom tune. Higher boost levels may need forged engine internals and driveline upgrades.' },
      { q: 'Can you finish a turbo kit someone else started?', a: 'Often, yes. We start with a full inspection of what is installed, then build a plan to finish and tune it correctly.' },
    ],
  },

  // 6 ─ Mustang
  {
    slug: 'mustang-performance-shop-dallas',
    title: 'Mustang Performance Shop in Dallas: Tuning and Builds',
    tag: 'Platforms',
    keywords: ['Mustang performance shop Dallas', 'Mustang tuning'],
    image: img('mustang-performance-shop-dallas', 'Dark green S650 Mustang with blue fog lights parked on brick pavers in a garage'),
    excerpt: 'Mustang tuning and power builds for the S197, S550, S650, Shelby GT350 and GT500, built around proven combinations with a reliability-first approach.',
    body: `
<p>Few cars respond to modifications like a Mustang. The Coyote 5.0 in particular takes well to boost, and the aftermarket is huge. That's also the trap: it's easy to stack parts that don't work together. Luxx Race builds Mustangs around proven combinations of boost, fueling and tuning, with reliability first.</p>
<h2>Mustang platforms we work on</h2>
<ul>
<li><strong>S197 (2005–2014).</strong> Including the 2011-up Coyote 5.0 cars and the supercharged Shelby GT500.</li>
<li><strong>S550 (2015–2023).</strong> The GT, the Shelby GT350 with its flat-plane-crank 5.2 Voodoo, and the supercharged Shelby GT500.</li>
<li><strong>S650 (2024–).</strong> The latest GT and Dark Horse. Tuning access on newer Mustangs depends on the model year and controller, so ask us about your exact car.</li>
</ul>
<h2>Popular Mustang upgrades</h2>
<ul>
<li><strong>Bolt-ons and tune.</strong> <a href="/shop/air-intakes/">Intake</a>, <a href="/blog/long-tube-header-installation/">long tube headers</a> and a custom tune, the classic first step on a Coyote.</li>
<li><strong>Superchargers.</strong> Twin-screw kits like Whipple, or centrifugal kits. See <a href="/blog/supercharger-installation-dallas/">supercharger installation</a>.</li>
<li><strong>Turbo kits.</strong> Single and twin turbo systems for big power goals.</li>
<li><strong>Fuel.</strong> Injectors, pumps and flex fuel for E85.</li>
<li><strong>Driveline.</strong> Clutches, axles and differentials that hold boosted torque. See <a href="/shop/driveline/">driveline</a>.</li>
<li><strong>Suspension.</strong> <a href="/shop/suspension/">Coilovers, springs and sway bars</a> to put the power down.</li>
</ul>
<h2>Mustang tuning</h2>
<p>Whether it's bolt-ons, a cam swap or a blower, the tune is what makes the combination work. We calibrate fuel, timing, airflow, throttle and transmission behavior for your parts, then verify on the <a href="/blog/dyno-tuning-dallas/">dyno</a>. Read more about <a href="/blog/ecu-tuning-dallas/">custom engine tuning</a>.</p>
<h2>Build it once</h2>
<p>The most expensive Mustang build is the one done twice. Tell us where you want the car to end up, and we'll plan the steps so each upgrade supports the next one instead of being replaced by it.</p>
<p>Bring your Mustang to Luxx Race in North Dallas. Call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'What Mustangs does Luxx Race work on?', a: 'S197, S550 and S650 Mustangs, plus the Shelby GT350 and GT500.' },
      { q: 'What is the best first mod for a Coyote Mustang?', a: 'For most street cars, an intake, long tube headers and a custom tune give the best return. If you plan to add boost later, tell us first so the parts you buy now still make sense.' },
      { q: 'Can a newer Mustang be tuned?', a: 'It depends on the model year and controller. Some newer cars need an unlocked or replacement module. Give us your exact year and model and we will tell you what is possible.' },
    ],
  },

  // 7 ─ Corvette   (REVIEW: C8 — confirm the shop takes C8 work before launch)
  {
    slug: 'corvette-performance-shop-dallas',
    title: 'Corvette Performance Shop in Dallas: C5 to C8 Tuning',
    tag: 'Platforms',
    keywords: ['Corvette performance shop Dallas', 'C8 Corvette tuning'],
    image: img('corvette-performance-shop-dallas', 'Silver C6 Corvette with spoke wheels, side view against a dark glass wall'),
    excerpt: 'Corvette performance from C5 through C7 (forced induction, fueling, engine builds and tuning), plus what to know about C8 Corvette tuning.',
    body: `
<p>The Corvette is one of the platforms we know best. From LS-powered C5s to supercharged C7s, Luxx Race does performance upgrades, forced induction, fueling, engine builds and tuning tailored to each car's setup.</p>
<h2>Corvette generations</h2>
<ul>
<li><strong>C5 (1997–2004).</strong> LS1 and the Z06's LS6. They're light, simple and respond well to a cam, heads and a tune.</li>
<li><strong>C6 (2005–2013).</strong> LS2, LS3, the 7.0-liter LS7 in the Z06, and the supercharged LS9 in the ZR1.</li>
<li><strong>C7 (2014–2019).</strong> The direct-injected LT1, the supercharged LT4 in the Z06, and the LT5 in the 2019 ZR1.</li>
<li><strong>C8 (2020–).</strong> Mid-engine with the LT2 and a dual-clutch transmission.</li>
</ul>
<h2>Popular Corvette upgrades</h2>
<ul>
<li><strong>Cam and valvetrain.</strong> The classic LS and LT power adder. See <a href="/blog/ls-engine-builds/">engine builds</a>.</li>
<li><strong>Forced induction.</strong> Supercharger upgrades on Z06 and ZR1, and complete kits on naturally aspirated cars. See <a href="/blog/supercharger-installation-dallas/">supercharger installation</a>.</li>
<li><strong>Cooling.</strong> Supercharged Corvettes are known for heat soak. Intercooler capacity and pump health matter. Read our <a href="/blog/zr1-intercooler-pump-not-working/">ZR1 intercooler pump guide</a>.</li>
<li><strong>Fuel.</strong> Pumps, injectors and E85 strategies for boosted cars.</li>
<li><strong>Exhaust.</strong> <a href="/blog/long-tube-header-installation/">Long tube headers</a> and cat-backs.</li>
<li><strong>Tuning.</strong> A <a href="/blog/dyno-tuning-dallas/">custom dyno tune</a> for the finished combination.</li>
</ul>
<h2>C8 Corvette tuning</h2>
<p>The C8 is a different kind of Corvette. It has the engine behind the driver, a dry-sump LT2 and an 8-speed dual-clutch transmission. Its newer electronics also mean tuning usually requires an unlocked or modified engine controller first, and transmission calibration is part of the picture. Common C8 upgrades include intake and exhaust, headers, a tune and, for big power, forced induction with the fuel and transmission work it needs.</p>
<p>C8 support is still changing. If you have a C8, call us before you buy parts so we can talk through what's tunable today and what your goal requires.</p>
<h2>Bring your Corvette to Luxx Race</h2>
<p>We're in North Dallas at ${where}. Call ${call} or ${quote} with your car and goal.</p>`,
    faq: [
      { q: 'Which Corvettes does Luxx Race work on?', a: 'Our core Corvette work is C5, C6 and C7, including Z06 and ZR1 models. Call us to talk through a C8.' },
      { q: 'Can a C8 Corvette be tuned?', a: 'Yes, but it usually requires unlocking or modifying the engine controller first, and support depends on the model year. Talk to us before buying parts.' },
      { q: 'Why does my supercharged Corvette lose power when hot?', a: 'Heat soak. When intake temperatures climb, the computer pulls timing to protect the engine. Check intercooler coolant level and flow, and the intercooler pump.' },
    ],
  },

  // 8 ─ Camaro
  {
    slug: 'camaro-performance-upgrades',
    title: 'Camaro Performance Upgrades and Camaro Tuning in Dallas',
    tag: 'Platforms',
    keywords: ['Camaro performance upgrades', 'Camaro tuning Dallas'],
    image: img('camaro-performance-upgrades', 'Carbon-fiber cold air intake with a red filter on black'),
    excerpt: 'Camaro performance upgrades for Gen 4, Gen 5 and Gen 6 cars, from cams and fueling to forced induction, and how Camaro tuning ties it together.',
    body: `
<p>From the LS1 Z28 to the supercharged ZL1, Camaros share the same strength: a V8 that responds well to airflow, fuel and calibration. Luxx Race builds Camaros for the street and the track with cam and valvetrain work, fueling, forced induction and power-focused builds.</p>
<h2>Camaro generations</h2>
<ul>
<li><strong>Gen 4 (1993–2002).</strong> The LS1 arrived in 1998 Z28 and SS models. Light cars with plenty of room to grow.</li>
<li><strong>Gen 5 (2010–2015).</strong> The SS with the LS3 (manual) or L99 (automatic), the supercharged LSA in the ZL1, and the LS7 in the Z/28.</li>
<li><strong>Gen 6 (2016–2024).</strong> The LT1 SS and 1LE, and the supercharged LT4 ZL1.</li>
</ul>
<h2>Camaro performance upgrades that work</h2>
<ul>
<li><strong>Intake, headers and tune.</strong> A solid first step on any V8 Camaro. See <a href="/shop/air-intakes/">air intakes</a> and <a href="/blog/long-tube-header-installation/">long tube headers</a>.</li>
<li><strong>Camshaft and valvetrain.</strong> The biggest naturally aspirated gain on LS and LT engines, with springs, pushrods and lifters to match.</li>
<li><strong>Supercharger upgrades.</strong> Pulleys, heat exchangers and fueling on the ZL1, or complete kits on the SS. See <a href="/blog/supercharger-installation-dallas/">supercharger installation</a>.</li>
<li><strong>Fuel system.</strong> Pumps, injectors and flex fuel for E85.</li>
<li><strong>Driveline.</strong> Clutches, converters and axles that hold the power. See <a href="/shop/driveline/">driveline</a>.</li>
<li><strong>Suspension.</strong> Handling and launch improvements for the street or track. See <a href="/shop/suspension/">suspension</a>.</li>
</ul>
<h2>Camaro tuning in Dallas</h2>
<p>Every combination above needs calibration to match. We tune Camaros for drivability, safety and repeatable performance, adjusting fuel, timing, airflow, torque management and transmission behavior, then verify with <a href="/blog/dyno-tuning-dallas/">dyno tuning</a>. Late-model cars may need an unlocked controller first. Ask us about your model year.</p>
<p>Bring your Camaro to Luxx Race in North Dallas. Call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'What is the best power upgrade for a Camaro SS?', a: 'For naturally aspirated power, a camshaft with valvetrain upgrades and a tune is the biggest step. For the most power, a supercharger with fuel and driveline support.' },
      { q: 'Do you tune ZL1 Camaros?', a: 'Yes. Supercharged ZL1s are a common platform for pulley, fueling, cooling and tuning upgrades.' },
      { q: 'Do I need a tune after a cold air intake on a Camaro?', a: 'An intake alone often runs fine without one, but a tune makes sure the airflow reading is correct. Anything beyond bolt-ons needs a custom tune.' },
    ],
  },

  // 9 ─ Exhaust
  {
    slug: 'long-tube-header-installation',
    title: 'Performance Exhaust and Long Tube Header Installation',
    tag: 'Parts & installs',
    keywords: ['performance exhaust installation', 'long tube header installation'],
    image: img('long-tube-header-installation', 'Pair of stainless steel long tube headers on black'),
    excerpt: 'Long tube headers, mid-pipes and cat-backs: what each part of a performance exhaust does, what to expect from installation, and why a tune is part of the job.',
    body: `
<p>A performance exhaust is often the first upgrade on a V8, and the right one does more than add sound. Headers and the right mid-pipe can unlock real power, especially when paired with a tune. Here's how the pieces fit together.</p>
<h2>The parts of a performance exhaust</h2>
<ul>
<li><strong>Headers.</strong> Replace the factory exhaust manifolds. <strong>Long tube headers</strong> have long, equal-length primary tubes that merge far down the car, which improves scavenging and makes the most power. <strong>Shorty headers</strong> are easier to fit but gain less.</li>
<li><strong>Mid-pipes.</strong> Connect the headers to the rest of the exhaust: X-pipe, H-pipe, with or without catalytic converters.</li>
<li><strong>Cat-back.</strong> Everything behind the converters, mostly about sound and weight.</li>
<li><strong>Mufflers and tips.</strong> Fine-tune the tone and the look.</li>
</ul>
<h2>Long tube header installation: what to expect</h2>
<p>Long tubes are among the more labor-intensive bolt-ons. Depending on the car, installation can mean lifting the engine slightly or loosening mounts, moving or removing steering and suspension parts, extending oxygen sensor wiring, and careful fitment so tubes clear the frame, steering and floor. Good installs use new gaskets, proper torque and anti-seize, and check for leaks after heat cycles.</p>
<h2>Why headers need a tune</h2>
<p>Headers change how the engine breathes and move the oxygen sensors. Without calibration, the engine may run lean or rich, set check-engine lights, or simply not make the power the parts are capable of. A <a href="/blog/ecu-tuning-dallas/">custom tune</a> after header installation is standard practice.</p>
<h2>Emissions and inspection</h2>
<p>Dallas County is an emissions-testing county in Texas. Removing catalytic converters is illegal on street cars under federal law, and it will fail inspection. Ask us about catted mid-pipe options and emissions-compliant parts for your car before you buy.</p>
<h2>Performance exhaust installation at Luxx Race</h2>
<p>We install headers, mid-pipes, cat-back systems and custom exhaust solutions on Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac platforms, and tune the car for the result. Browse <a href="/shop/exhaust/">exhaust parts</a>, call ${call} or ${quote}.</p>`,
    faq: [
      { q: 'Are long tube headers worth it?', a: 'On most V8s, long tube headers with a tune are one of the best bolt-on power upgrades. They take more labor to install than shorty headers, but gain more.' },
      { q: 'Do I need a tune after installing headers?', a: 'Yes. Headers change airflow and oxygen sensor placement, and a tune keeps fueling correct and prevents check-engine lights.' },
      { q: 'Will long tube headers pass emissions in Dallas?', a: 'Only with catalytic converters in place and a compliant setup. Dallas County requires emissions testing; ask us about catted mid-pipes for your car.' },
    ],
  },

  // 10 ─ Engine builds
  {
    slug: 'ls-engine-builds',
    title: 'High-Performance Engine Builds and LS Engine Builds',
    tag: 'Builds',
    keywords: ['high-performance engine builds', 'LS engine builds'],
    image: img('ls-engine-builds', 'Performance camshaft for a V8 engine on black'),
    excerpt: 'How high-performance LS and LT engine builds are planned around your power goal: short or long block, cams, heads, forged internals, oiling and tuning.',
    body: `
<p>At some point, every serious build runs into the limit of the factory engine. A high-performance engine build moves that limit, whether the goal is a stronger bottom end for boost, a big-cam naturally aspirated street car, or more displacement. The key is planning the engine around how the car will be used.</p>
<h2>Short block, long block or complete engine</h2>
<ul>
<li><strong>Short block.</strong> The block, crankshaft, rods and pistons. This is where strength for boost and rpm comes from.</li>
<li><strong>Long block.</strong> A short block plus cylinder heads, camshaft and valvetrain.</li>
<li><strong>Complete engine.</strong> Everything, including intake, accessories and fuel system, ready to run.</li>
</ul>
<h2>LS engine builds</h2>
<p>The GM LS family (LS1, LS2, LS3, LS6, LS7, the supercharged LSA and LS9, and truck variants) is one of the most common performance platforms in the world. Typical LS engine builds include:</p>
<ul>
<li><strong>Cam and valvetrain.</strong> A cam matched to the heads, converter and gearing, with springs, pushrods and lifters to support it.</li>
<li><strong>Cylinder heads.</strong> Better-flowing heads, ported or aftermarket.</li>
<li><strong>Forged rotating assembly.</strong> A crank, rods and pistons built for boost or high rpm.</li>
<li><strong>Stroker displacement.</strong> More cubic inches for more torque everywhere.</li>
<li><strong>Oiling and cooling.</strong> Pump, pan and cooling upgrades for track use or high boost.</li>
</ul>
<p>The newer LT engines (LT1, LT4, LT2) follow the same logic with direct injection and their own valvetrain details.</p>
<h2>Plan the engine around the goal</h2>
<p>A forged short block for 900 horsepower of boost is a different engine from a high-revving naturally aspirated street car. Before parts are ordered, we settle the power goal, fuel, rpm range, transmission and how the car will be driven. That plan decides compression, cam, heads and the supporting modifications.</p>
<h2>Break-in and validation</h2>
<p>A new engine needs a proper break-in, then verification: leak checks, oil pressure, temperatures and a careful <a href="/blog/dyno-tuning-dallas/">dyno tune</a>. Skipping this is how expensive builds fail early.</p>
<h2>Engine builds at Luxx Race</h2>
<p>We do short and long block builds, cam and valvetrain upgrades, cylinder head work, and the oiling, cooling and fuel modifications that go with them, planned for the street or the track. Browse <a href="/shop/engine/">engine parts</a>, call ${call} or ${consult}.</p>`,
    faq: [
      { q: 'Do I need a forged engine for a supercharger?', a: 'Not always. Many factory engines handle moderate boost with a good tune. Higher boost levels and power goals call for forged internals. We will tell you where that line is for your engine.' },
      { q: 'What is the difference between a short block and a long block?', a: 'A short block is the block and rotating assembly. A long block adds the cylinder heads, camshaft and valvetrain.' },
      { q: 'Do you build LT engines as well as LS?', a: 'Yes. We work on both GM LS and LT engines, along with the other engines in our core platforms.' },
    ],
  },

  // 11 ─ European   (REVIEW: confirm the shop takes Audi / BMW work before launch)
  {
    slug: 'european-performance-shop',
    title: 'European Performance in Dallas: Audi R8 and BMW Tuning',
    tag: 'Platforms',
    keywords: ['Audi R8 tuning', 'BMW performance shop'],
    image: img('european-performance-shop', 'Polished multi-spoke forged performance wheel on black'),
    excerpt: 'What to know before modifying an Audi R8 or BMW: ECU tuning, exhaust, forced induction and the supporting work, and what to ask a performance shop.',
    body: `
<p>European performance cars reward careful work. They're tightly packaged, heavily electronic and engineered with small margins, so the right approach is a plan built on data, not a pile of parts. Here's what to know before modifying an Audi R8 or a BMW.</p>
<h2>Audi R8 tuning</h2>
<p>The R8 came with a naturally aspirated 4.2-liter V8 in early cars and the 5.2-liter V10 shared with the Lamborghini Huracán. Common upgrade paths:</p>
<ul>
<li><strong>Exhaust.</strong> Headers and valved systems, mostly for sound with modest gains on a naturally aspirated engine.</li>
<li><strong>ECU and transmission tuning.</strong> Throttle response, rev limits and shift behavior, plus calibration for any hardware changes.</li>
<li><strong>Forced induction.</strong> Twin turbo kits are where the R8 V10 makes dramatic power. They need fuel system work, cooling, transmission and driveline upgrades, and a full custom calibration.</li>
</ul>
<h2>Choosing a BMW performance shop</h2>
<p>Modern BMWs, especially the turbocharged inline-sixes, respond strongly to tuning. A good BMW performance shop should cover:</p>
<ul>
<li><strong>ECU tuning</strong> for boost, timing and fuel, with logging to confirm the car is safe.</li>
<li><strong>Cooling.</strong> Charge cooling and oil cooling for hard driving and Texas heat.</li>
<li><strong>Fuel.</strong> Port injection or ethanol blends where power goals exceed the factory system.</li>
<li><strong>Drivetrain.</strong> Transmission tuning and clutch or converter limits.</li>
<li><strong>Diagnostics.</strong> European cars depend on module coding and sensors, so fault codes must be solved, not cleared.</li>
</ul>
<h2>What to ask before you modify</h2>
<ul>
<li>How will the change affect warranty coverage and emissions inspection?</li>
<li>Is the controller tunable for this model year?</li>
<li>What supporting work does the power goal need?</li>
<li>How will the result be verified?</li>
</ul>
<h2>Talk to Luxx Race</h2>
<p>Our process is the same for any car: <a href="/services/">diagnose first</a>, plan the whole combination, install it right and <a href="/blog/ecu-tuning-dallas/">calibrate</a> it for repeatable performance. If you have an Audi R8, BMW or other European car, call ${call} or ${consult} and we'll tell you honestly what we can do for it.</p>`,
    faq: [
      { q: 'Can an Audi R8 V10 be tuned?', a: 'Yes. ECU and transmission tuning, exhaust and twin turbo systems are all common. Big power gains come from forced induction, which needs extensive supporting work.' },
      { q: 'Does Luxx Race work on BMWs and Audis?', a: 'Our core platforms are American V8s. Call us about your European car and we will tell you honestly whether we are the right shop for it.' },
      { q: 'Will tuning void my warranty?', a: 'It can affect coverage of related parts. Talk to us and your dealer about your warranty before modifying a car still under factory coverage.' },
    ],
  },

  // 12 ─ Exotic   (REVIEW: confirm the shop takes Lamborghini / exotic work before launch)
  {
    slug: 'exotic-car-tuning-dallas',
    title: 'Exotic Car Tuning in Dallas: Lamborghini Upgrades',
    tag: 'Platforms',
    keywords: ['exotic car tuning Dallas', 'Lamborghini performance upgrades'],
    image: img('exotic-car-tuning-dallas', 'White Dodge Viper with dark stripes driving through a concrete parking structure'),
    excerpt: 'How to approach exotic car tuning and Lamborghini performance upgrades, from exhaust and ECU work to twin turbo builds, without risking a very expensive engine.',
    body: `
<p>Exotic and supercar owners in Dallas want the same thing every enthusiast does, more performance, but the stakes are higher. Parts are expensive, packaging is tight and the electronics are complex. Exotic car tuning has to be careful, documented and done for a clear goal.</p>
<h2>Lamborghini performance upgrades</h2>
<ul>
<li><strong>Exhaust.</strong> Valved systems and lightweight headers for sound and a small gain on naturally aspirated V10 and V12 engines.</li>
<li><strong>ECU and transmission tuning.</strong> Throttle mapping, rev limits, shift speed and launch behavior.</li>
<li><strong>Intake and cooling.</strong> Airflow and heat management, especially for Texas summers and track days.</li>
<li><strong>Forced induction.</strong> Twin turbo conversions on the Huracán and Gallardo V10 make huge power, and require fuel system, cooling, transmission and often engine internal upgrades, plus full custom calibration.</li>
<li><strong>Wheels and suspension.</strong> Lighter <a href="/shop/wheels/">wheels</a> and adjustable suspension change how the car feels more than most engine mods.</li>
</ul>
<h2>Viper: the American exotic</h2>
<p>The Dodge Viper is a core platform at Luxx Race. Its 8.4-liter V10 in the Gen 5 car responds well to exhaust, intake, fueling and calibration, and our Viper work covers high-performance builds, fueling support, diagnostics and tuning for serious setups.</p>
<h2>Rules for tuning an exotic</h2>
<ul>
<li><strong>Baseline first.</strong> Health check, data logs and a measured starting point before changes.</li>
<li><strong>Plan the whole system.</strong> A twin turbo kit without the transmission and cooling work is a breakdown waiting to happen.</li>
<li><strong>Know the warranty and resale impact.</strong> Keep original parts and records.</li>
<li><strong>Verify everything.</strong> <a href="/blog/dyno-tuning-dallas/">Dyno tuning</a> and logs, not guesses.</li>
</ul>
<h2>Talk to us about your car</h2>
<p>If you have a Viper, Lamborghini or other exotic, call ${call} or ${consult}. We'll talk through your goal and tell you plainly what we can take on.</p>`,
    faq: [
      { q: 'What is the best performance upgrade for a Lamborghini Huracán?', a: 'For sound and response, exhaust plus ECU and transmission tuning. For large power gains, a twin turbo system, which requires major supporting upgrades and custom calibration.' },
      { q: 'Does Luxx Race work on Vipers?', a: 'Yes. The Viper is one of our core platforms, including high-performance builds, fueling, diagnostics and tuning.' },
      { q: 'Is it safe to tune an exotic car?', a: 'With a health check, a conservative plan, the right supporting modifications and verified tuning, yes. Problems come from skipping those steps.' },
    ],
  },
];

export const GUIDES = G.map((g, i) => ({
  ...g,
  // First in the list = newest, so the blog shows them in this order.
  published: at(G.length - 1 - i),
  modified: at(G.length - 1 - i),
  gallery: [],
}));
