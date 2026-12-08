// Portfolio Data Configuration
// Edit this file to customize your portfolio content

export const siteConfig = {
  name: "Yegor Lushpin",
  title: "Electrical Engineering Student",
  subtitle: "University of Cincinnati | TREW Automation Co-op '26",
  description: "Electrical Engineering student passionate about embedded systems, battery technology, and renewable energy. Currently on my 1st Co-op at TREW Automation (Aug 2026 to Present) | Seeking 2nd Co-op Summer 2027.",
  email: "lushpiev@mail.uc.edu",
  phone: "(859) 786-2491",
  location: "Cincinnati, Ohio",
  availability: "1st Co-op: TREW Automation, Aug 2026 to Present | Seeking 2nd Co-op Summer 2027",
  social: {
    linkedin: "https://www.linkedin.com/in/yegorlushpin",
    github: "https://github.com/egrqwertyuio",
    twitter: "",
  },
  resumeUrl: "/resume.pdf",
};

export const aboutData = {
  bio: `My name is Yegor Lushpin, I am an Electrical Engineering student at the University of Cincinnati with hands-on experience in high-voltage battery systems, iOS development, and scientific computing.
  I have contributed to a NASA-supported citizen science app for photographing solar eclipses and am currently supporting the design and integration of high-voltage battery systems for a Formula SAE electric race car. 
  
  I am passionate about embedded systems, battery technology, and solving problems in general. However I am most passionate about making a change in this world, my dream job is in Renewable and Clean Energy Systems and adjacent industries. 

  I am currently on my 1st co-op at TREW Automation in West Chester, OH (Aug 2026 to Present), focused on electrical drawings and design. I am actively seeking a 2nd co-op for Summer 2027.
  
  I also love my dog, Gosha, he is a 2 years old squishy pug and he is the best. P.S. there is an easter egg somewhere on my page about him, can you find it?`,
  specialties: [
    "Battery Systems & HV Safety",
    "iOS Development (Swift)",
    "MATLAB Modeling",
    "PCB Design (KiCad)",
    "Embedded Systems",
    "Test & Validation",
  ],
  education: [
    {
      degree: "B.S. in Electrical Engineering",
      school: "University of Cincinnati",
      year: "Expected May 2030",
      description: "GPA: 2.91",
    },
    {
      degree: "High School Diploma, Summa Cum Laude",
      school: "Campbell County High School, Alexandria, KY",
      year: "Jun 2025",
      description: "GPA: 4.00",
    },
  ],
  certifications: [
    "Microsoft Office (Word, Excel, PowerPoint) - May 2023",
    "NFPA 70E for Qualified Workers (EPSCO)",
    "OSHA 10-Hour General Industry",
  ],
};

export const skillsData = {
  hardware: [
    { name: "Oscilloscope", level: 50 },
    { name: "Multimeter", level: 60 },
    { name: "Soldering", level: 80 },
    { name: "KiCad", level: 50 },
    { name: "Battery Systems", level: 50 },
    { name: "HV Safety", level: 50 },
  ],
  embedded: [
    { name: "C/C++", level: 70 },
    { name: "Python", level: 80 },
    { name: "Java", level: 80 },
    { name: "Swift", level: 70 },
    { name: "MATLAB", level: 75 },
    { name: "LabVIEW", level: 60 },
  ],
  tools: [
    { name: "Visual Studio Code", level: 80 },
    { name: "Git", level: 80 },
    { name: "Linux", level: 60 },
    { name: "Microsoft Office", level: 95 },
    { name: "Seimens NX", level: 75 },
    { name: "Simulink", level: 60 },
    { name: "AutoCAD Electrical", level: 70 },
    { name: "Autodesk Vault", level: 60 },
    { name: "SharePoint", level: 60 },
    { name: "Microsoft Teams", level: 80 },
  ],
  software: [
    { name: "Python", level: 80 },
    { name: "Git", level: 70 },
    { name: "Linux", level: 60 },
    { name: "Swift (iOS)", level: 60 },
    { name: "Java", level: 80 },
    { name: "C/C++", level: 70 },
  ],
};

export const projectsData = [
  {
    id: 1,
    title: "Bearcats Electric Racing — Battery Systems",
    description: "EV4's high-voltage accumulator (busbars, fusible links, 3D-modeled pack components — 1st place at CEAS Expo 2026) and the cell-testing work I'm doing now to pick the next pack's cell and configuration.",
    image: "/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Exploded_Labeled.jpg",
    gallery: [
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Exploded_Labeled.jpg", alt: "EV4 accumulator labeled exploded view" },
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_In_Chassis.jpg", alt: "Accumulator installed in the EV4 chassis" },
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/TestDashboard.jpg", alt: "EV5 cell test dashboard with live thermal map" },
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/BusBars/image0.jpeg", alt: "Busbar assembly" },
    ],
    technologies: ["HV Systems", "FSAE", "Battery Pack Design", "CAD", "Cell Characterization"],
    category: "Hardware",
    github: "",
    demo: "",
    featured: true,
    caseStudyUrl: "/ev4",
  },
  {
    id: 13,
    slug: "battery-cell-testing-and-simulations",
    title: "Battery Cell Testing and Simulations",
    description: "Choosing the cell and pack layout for the next Formula SAE electric accumulator. Six iterations of test rig, method, and simulation over five months, including the measurement mistakes I found in my own work and what is still open.",
    image: "/images/projects/BearcatsElectricRacing/SelfTesting/TestDashboard.jpg",
    gallery: [
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/TestDashboard.jpg", alt: "Custom cell test dashboard with live thermal map" },
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_3p_vs_4p.png", alt: "3p vs 4p pack comparison from measured cell data" },
      { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/ThermalChamberSetup.jpg", alt: "Insulated thermal test enclosure with ESP32 DAQ" },
    ],
    technologies: ["Battery Cell Characterization", "Python", "MATLAB / Simscape", "Raspberry Pi", "SCPI Test Automation", "Pack Simulation"],
    category: "Hardware",
    github: "",
    demo: "",
    featured: true,
    inProgress: true,
    stages: [
      {
        label: "Iteration 1: Manual Bench Rig",
        status: "Superseded · Jul to Aug 2026",
        summary: "The first version of the test setup: a BK Precision 8601 electronic load, a Kelvin-clamped copper-lug fixture, six thermocouples into an ESP32, and a dashboard I wrote to run the tests and log the data. I used it on the first three candidate cells (RS50, JP40, EVE 50PL) and learned that a lot of what I thought I knew about my own measurements was wrong.",
        gallery: [
          { type: "video" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/CellThermalTest.mp4", alt: "Cell thermal test walkthrough" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/SingleCellTestRig.jpg", alt: "Single cell Kelvin-clamp test fixture on the BK Precision 8601 load" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/CellChargingSetup.jpg", alt: "Individual cell charging setup before pack parallel top-off" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/ThermalChamberSetup.jpg", alt: "Foil-insulated thermal test enclosure with ESP32 DAQ and dashboard laptop" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/EnclosureInterior.jpg", alt: "Empty thermal enclosure interior, foam and gold mylar lining" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/EnclosureInteriorWithCell.jpg", alt: "Cell loaded in the thermal enclosure with thermocouples" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/ThermocoupleRig.jpg", alt: "Six-channel thermocouple breakout wired to the ESP32 DAQ" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/TestDashboard.jpg", alt: "Custom BK 8601 dashboard with live thermal map" },
        ],
        deliverables: [
          "Single-cell bench rig: BK 8601 load, Kelvin-clamped fixture, and a foil-and-foam insulated enclosure",
          "Six-channel Type-K thermocouple DAQ on an ESP32 (five along the cell, one ambient) with an ice-bath calibration",
          "Custom dashboard that controls the load, logs each test article, and draws a live thermal map of the cell",
          "Test procedure: 1C capacity, rated-current capacity to a 60 °C cutoff, then a 50 A / 10 s DCIR pulse at 50% SOC",
          "Article 01 results for three candidate cells",
        ],
        role: "I built the rig and the dashboard and ran the tests with teammate Hayden Geiger. Every run ended at the 2.5V floor and a 60 °C cutoff, was attended by at least two people, and had water and gloves on standby.",
        findings: [
          "1C capacity: RS50 5.00 Ah, EVE 50PL 5.03 Ah, JP40 3.95 Ah.",
          "At 50 A (about 10C) all three cells hit the 60 °C limit within seconds of each other with terminal voltage still well above cutoff. Cooling, not cell choice, limits high-rate use.",
          "Capacity delivered before the thermal trip at 50 A: RS50 1.90 Ah, JP40 1.89 Ah, EVE 50PL 1.76 Ah.",
          "These runs were effectively 2-wire, taken before the sense fix in iteration 2, so I do not rank cells on their resistance numbers.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "My early resistance readings were about 2x higher than any datasheet.",
            fix: "I measured the fixture with a 20 A drop test (5.544 mΩ) and subtracted it. That was built on the wrong mechanism, and I retired it in iteration 2.",
          },
          {
            issue: "My ice-bath thermocouple calibration used one reference channel that itself read +1.85 °C, and I assumed one offset error with no gain error.",
            fix: "I gave TC1 to TC5 their own offsets against the reference. Reviewers later said this is still single-point and recommended an ice plus boiling-water two-point calibration.",
          },
          {
            issue: "My ice-bag calorimetry assumed the ice started at 0 °C. The method review showed that made the result about a 2.6x underestimate.",
            fix: "The fix is to change the method so it does not depend on the starting ice temperature. The calorimetry number is not used for decisions.",
          },
          {
            issue: "Spot-welding sense tabs to a caseless cell shorted it for about a microsecond once.",
            fix: "Reviewers called it risky. Bare-can handling is now a written safety rule in the test plan.",
          },
        ],
      },
      {
        label: "Iteration 2: Design Review and the Sense-Path Fix",
        status: "Resolved · Aug 2026",
        summary: "I took the rig to a 72-minute design review with alumni engineers and came out with a 12-item list of problems in my own method, three of them blocking. The first one I fixed was the sense path: the 4-wire Kelvin sense had never been measuring at the cell.",
        gallery: [
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/SelfTesting/SingleCellTestRig.jpg", alt: "Single cell Kelvin-clamp test fixture on the BK Precision 8601 load" },
        ],
        deliverables: [
          "Sourced method review: 12 issues ranked by severity, each tied to a standard or paper (about 60 sources)",
          "A gated plan: narrow to two finalist cells first, then DCIR across temperature and SOC plus a validated cell model",
          "Phase 2 cell test plan with safety rules S1 to S6, rig qualification checks, and an uncertainty budget",
          "Sense wires spot-welded directly onto the cell can",
        ],
        role: "I turned the review into the method audit and the test plan, and did the sense-path debugging on the bench.",
        findings: [
          "Remote sense on the 8601 is a menu setting plus a rear-terminal connection, with no SCPI command, and it had never been enabled. Every reading was effectively 2-wire.",
          "Spot-welding the sense wires to the cell can removed about 4.6 mΩ of fixture resistance: 13.38 mΩ 2-wire against about 8.75 mΩ welded on RS50 near full charge. Measured, not estimated.",
          "Checked against a calibrated HP 34401A on the terminal faces, the two meters agreed within about 1 mV at rest and diverged under 20 A.",
          "Reviewers also showed I was computing resistance from the wrong two voltage points, which led straight to iteration 3.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "I computed DCIR from a settled voltage after the pulse instead of across the current step.",
            fix: "Rewrote the math to take the step during the pulse. SOC drift alone is about 2.8% over a 50 A, 10 s pulse on a 5 Ah cell, which is up to 8 to 10% error near the SOC knees.",
          },
          {
            issue: "I tested in constant-current mode, but the inverter draws constant power, so current rises as the pack sags.",
            fix: "Added a constant-power endurance waveform, scaled to a single cell, to the Phase 2 plan.",
          },
          {
            issue: "Subtracting a fixed 5.544 mΩ fixture offset was wrong in principle, because contact resistance is not a constant.",
            fix: "Replaced by the spot-weld, which takes the contact out of the sense path.",
          },
          {
            issue: "Every cell type has n = 1 and no variance is reported.",
            fix: "Still open. The plan needs n of 3 or more before any ranking statement.",
          },
        ],
      },
      {
        label: "Iteration 3: The DCIR Forensic",
        status: "Resolved, one item open · Sep 2026",
        summary: "Even with the sense fixed, my numbers disagreed with every datasheet, this time about 2x too low. I went through the raw scope captures sample by sample and found a labelling error, not a measurement error: the number my dashboard called DCIR was a 500 Hz AC impedance.",
        gallery: [
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_dcr_growth.png", alt: "Resistance growing through a 4C pulse, raw and traverse-corrected (JP30, measured later with the autonomous rig)" },
        ],
        deliverables: [
          "Sample-by-sample forensic of the two-channel scope captures on RS50, JP40, and P30B",
          "Rebuilt extraction that reports every resistance at a named timescale (true ohmic, 1 ms, 10 ms, 10 s)",
          "DCIR procedure Rev A based on ISO 12405-4, with a pulse-duration ladder",
          "Side-by-side of the IEC, ISO, and USABC pulse definitions",
        ],
        role: "I did the forensic, wrote the spec for the new extraction, and checked the rebuilt code against the raw samples.",
        findings: [
          "The dashboard read the voltage step a fixed 2 ms after the current edge. A read at time t is a frequency of about 1/t, so that is 500 Hz, right next to the 1 kHz ACIR condition datasheets quote. I was comparing two different quantities.",
          "At named timescales RS50 goes from about 3.2 mΩ true ohmic, to 4.47 mΩ at 1 ms, to 10.36 mΩ at 10 s. JP40 goes 3.7, 5.13, 9.86. P30B, an 18650, goes 6.3, 7.12, 13.70.",
          "The ratio of 10 s resistance to 1 ms resistance is 1.92 to 2.32 for my cells and 1.97 to 2.14 for Molicel's own published cells. The measurement chain was producing physically correct results, and nothing needed rebuilding.",
          "The two tabless 21700s carry most of their impedance in charge transfer, while the 18650 carries most of it as ohmic resistance. That only shows up once resistance is read at a named timescale.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "Several lines in my own instructions were false: that the load slews at about 6 Hz (the edge completes in under 32 µs), and that the current onset edge could never be used (it latched on 2 of 3 runs).",
            fix: "Corrected at the source and documented, instead of silently edited. The original too-high and the later too-low symptoms had the same root cause: no number was ever tied to a timescale.",
          },
          {
            issue: "My true ohmic number depends on how many microseconds I skip after the edge, about 0.08 mΩ per 16 µs. An even-count median I specified also created half-step values that exist in no sample.",
            fix: "Fixed the program at a 20 µs skip and 80 µs window, made the skip part of the definition, and switched to an odd-count median.",
          },
          {
            issue: "I first claimed using I²R at 10 s overstated heat by 43%.",
            fix: "Retracted after checking. It is about 3%, and the bigger gap is the missing entropic heat term.",
          },
          {
            issue: "RS50 onset and revert ohmic resistance differ by 0.593 mΩ against a 0.30 mΩ gate.",
            fix: "Still open. I flagged it instead of tuning around it.",
          },
        ],
      },
      {
        label: "Iteration 4: Autonomous Test Rig",
        status: "Current, not yet walk-away-safe · Oct 2026",
        summary: "Multi-week cell characterization is not something to run by hand, so I built a single-cell rig derived from SAE J3220 on a Raspberry Pi 4 that runs capacity, max discharge power, DCR, and SOC-OCV tests on its own. Hard cutoffs sit at 2.5V and 60 °C.",
        gallery: [],
        deliverables: [
          "Python test controller on a Raspberry Pi 4 with a terminal dashboard",
          "Instruments bound by serial number: BK 8601 load, Siglent SPD3303X-E supply, and a Keysight 34465A DMM reading every voltage 4-wire",
          "Four-test sequence: capacity, max discharge power at 5/10/20/50/90% SOC, DCR at 90/50/20/10%, and a 20-point SOC-OCV table",
          "Safety layer with a watchdog, auto-reconnect, a safe-hold that cuts everything reachable, and a safety-validation run",
          "Per-point run-state log so a run can resume after a fault",
        ],
        role: "I designed and wrote the controller and instrument drivers and debugged the instrument layer on real hardware.",
        findings: [
          "The load's USB connection dropped for weeks. Testing each query alone showed 200 of 200 clean reads for current and for voltage, but the very first :MEAS:POW? wedged the USB bulk endpoint every time. The fix was two lines: compute V times I instead. No hardware was bought.",
          "A wedged load recovers without a power cycle by clearing the endpoint halt over USB, in about 5 seconds.",
          "On Oct 6 the rig completed its first full unattended constant-current charge, with the watchdog never tripping.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "I misdiagnosed the USB drops for weeks, chasing concurrency, hubs, and separate USB buses.",
            fix: "The real cause was one SCPI query. An unsupported query stalls these instruments, so nothing goes in a poll loop until it is hardware-confirmed. An unsupported OUTP? query pipe-errored the supply the same way.",
          },
          {
            issue: "The supply reported a serial number padded with NUL characters, so the exact-match never opened it.",
            fix: "Normalize the serial on both sides of the compare.",
          },
          {
            issue: "The sequencer and watchdog both read the DMM over a thread-unsafe VXI-11 layer and interleaved packets.",
            fix: "A per-instrument lock around each single I/O call, never across a sleep or pulse.",
          },
          {
            issue: "State of charge was counted from commanded current, not measured current.",
            fix: "Count measured current each interval, with a fallback counter and a degraded flag.",
          },
          {
            issue: "My first JP30 attempt aborted with a 0.000 V floor trip during charge from a sense fault, and 24 of the 26 run folders in my first data pull were aborted runs or commissioning stubs.",
            fix: "Only two complete characterization articles exist, and both are JP30.",
          },
          {
            issue: "The rig is not walk-away-safe. The load and supply share the cell wire with no isolating relay, so a load whose USB dies mid-discharge cannot be cut off in software. The older bench tools also still send the query that wedges the load.",
            fix: "Still open. Next steps are an attended safety-validation gate and an isolation relay.",
          },
        ],
      },
      {
        label: "Iteration 5: JP30 Characterization",
        status: "Complete, n = 2 · Oct to Nov 2026",
        summary: "To prove the method end to end, I ran the rig on a JP30 18650, a consistency anchor rather than an EV5 candidate, for two weeks at room temperature, then repeated it on a fresh cell. This is a method-proving screening study, not a cell ranking.",
        gallery: [
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_resistance_vs_SOC.png", alt: "JP30 resistance vs SOC at three timescales, raw and traverse-corrected" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_max_current.png", alt: "JP30 max discharge current to 2.5 V vs SOC and pulse duration" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_campaign_timeline.png", alt: "JP30 two-week test campaign timeline with safety events marked" },
        ],
        deliverables: [
          "Full characterization of one 18650: capacity, SOC-OCV, resistance vs SOC at three timescales, max discharge current vs SOC and duration, and thermal mass",
          "A second article on a fresh cell to check reproducibility",
          "A math handoff deriving every number from the raw voltage and current logs",
        ],
        role: "I ran the rig, derived every number from the raw logs, and wrote the analysis, including the findings that went against my own rig.",
        findings: [
          "Capacity is 2.90 Ah and 10.67 Wh, a little under the 3.0 Ah label.",
          "Resistance is bathtub-shaped, lowest at about 12.6 mΩ through mid-SOC. Thermal mass is about 44.5 J/K. A full cell handles 60 A, the load's ceiling, while a nearly empty one quits at a few amps.",
          "Article 3 reproduced Article 2: capacity within 0.55% and SOC-OCV within 3 mV above 25% SOC.",
          "The resistance differences between articles were temperature, not the cell, at about -2.6% per °C. An uncontrolled ambient swing of 1 to 2 °C moves R by 3 to 6%, more than the cell-to-cell difference, so temperature is now the largest uncertainty on R.",
          "Article 3 was the cleanest run: 227.7 hours, 41 of 41 points done, zero recoveries. Article 2 had 3 recoveries, 3 safe-holds, and 74 hours of idle time.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "The DCR pulse ran at 11.6 A, which is 4C, instead of the gentle pulse in the method notes. At 4C the pulse slides about 3.4% SOC and contaminates the voltage drop.",
            fix: "I report raw and OCV-traverse-corrected values and label them 30 s large-signal DCR at 4C, never bare DCR. Whether 4C was intended is still to be confirmed.",
          },
          {
            issue: "The 10% SOC DCR point is invalid in both articles: the cell tripped the 2.5V floor at 24.7 s.",
            fix: "Excluded, and low-SOC power values are flagged at plus or minus 10%.",
          },
          {
            issue: "A safety finding against my own rig: 25 of 59 power trials in article 2 and 26 of 58 in article 3 dipped under the 2.45V window, worst case 2.066 V, and 0.6 s logging is too slow to catch a 1 s pulse.",
            fix: "Under my own written rule both articles are retirement candidates. Open: set a loaded-transient allowance or fix the power search before article 4.",
          },
          {
            issue: "After the 60 A pulse at 50% SOC, charging started with the cell at 44.3 °C average, breaking my charge temperature rule. None of the fixes from article 2 were in place for article 3.",
            fix: "Still open. A charge-temperature gate comes next.",
          },
          {
            issue: "Low-SOC charge setpoints drifted about 25 mV over two weeks, roughly 2% SOC uncertainty below 50%.",
            fix: "Re-measure capacity at the end of every article.",
          },
        ],
      },
      {
        label: "Iteration 6: Pack Simulation, 3P vs 4P",
        status: "Current, 4P unconfirmed · Nov 2026",
        summary: "I swapped the measured JP30 data into the EV4 pack model and compared 140S4P against 140S3P under constant-power loads, a flat bounding case and a realistic lap, asking one question: which layout finishes endurance?",
        gallery: [
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_3p_vs_4p.png", alt: "3p vs 4p on a measured-data basis: per-cell current, heat, temperature rise, empty SOC, usable energy" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/EV5/JP30_capability_vs_demand.png", alt: "JP30 measured capability vs 3p and 4p per-cell demand" },
          { type: "image" as const, src: "/images/projects/BearcatsElectricRacing/Telemetry/EnduranceSimTelemetry.png", alt: "Endurance speed map, speed vs distance, and power distribution vs telemetry" },
        ],
        deliverables: [
          "MATLAB/Simscape pack model reworked from EV4 with measured JP30 parameters: voltage curve, resistance, 2.90 Ah, and thermal mass",
          "Constant-power load that stops at 2.5V per cell",
          "A realistic lap profile calibrated against energy-meter telemetry from other teams, plus flat bounding cases at 30.8, 70, and 80 kW",
          "A 25-slide verdict deck",
        ],
        role: "I rebuilt the model, ran every case, and wrote up the verdict with its caveats.",
        findings: [
          "On the realistic lap, 4P finishes all 22 laps (about 21.7 km) with about a quarter of its charge left. 3P hits the 2.5V per-cell floor at 18.8 km (87%) and stops.",
          "3P sags harder and heats nearly twice as much with no cooling: about 40 K against 22 K over the run.",
          "At 50 kW, per-cell current is 34.6 A for 3P and 25.2 A for 4P, and heat per cell is 11.1 W against 5.5 W.",
          "At the 70 and 80 kW bounding loads, 3P runs above the 60 A measured range for essentially the whole run.",
          "Verdict: 3P is ruled out for JP30. 4P is close but not confirmed.",
        ],
        issuesLabel: "Problems, Mistakes & Open Items",
        issues: [
          {
            issue: "The EV4 model I inherited had bugs: a 10x typo in R0 at 10% SOC, only one of five modules starting charged while the rest started at 0, and a load named PackSim80kW that was really a flat 9 A, about 1.5 kW.",
            fix: "Fixed in my copy and flagged to the EV4 owners.",
          },
          {
            issue: "The lap sim computes tractive force as 4T/D instead of 2T/D, which doubles power on every lap sim, and it hardcodes a gear ratio of 10.5 instead of the configured 16.",
            fix: "Fixed the force in my copy only and flagged both to the vehicle dynamics team to confirm. Even after the fix the lap runs about 30% hot against telemetry at the peaks.",
          },
          {
            issue: "My realistic lap asks for about 4.2 kWh when a real endurance is nearer 5.2 kWh. At the higher figure the 4P margin nearly disappears, about 4% short.",
            fix: "I report 4P as close, not comfortable.",
          },
          {
            issue: "Limits: one 18650, resistance at 10 s and room temperature, no cooling model, and a calibrated rather than measured load. The actual candidates (RS50, JP40, EVE 50PL) do not have complete autonomous-rig articles yet.",
            fix: "Still open. Settling 4P needs a real logged endurance run, resistance above 60 A, and repeats on more cells. Ranking the candidates is the next step.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "sunsketcher",
    title: "SunSketcher",
    description: "NASA-supported citizen science project that lets anyone in the path of totality automatically photograph total solar eclipses, contributing precisely timed images that help researchers measure the Sun's size, shape, and internal dynamics. I worked on the iOS app and on the MATLAB eclipse simulations.",
    image: "/images/projects/SunSketcher/MatLabSunSketcherGraph1.png",
    gallery: [
      { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph1.png", alt: "Eclipse simulation graph 1" },
      { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph2.png", alt: "Eclipse simulation graph 2" },
      { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph3.png", alt: "Eclipse simulation graph 3" },
      { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherMoonGraph.png", alt: "Moon simulation graph" },
      { type: "image" as const, src: "/images/projects/SunSketcher/IOS Development.jpeg", alt: "SunSketcher iOS development" },
    ],
    technologies: ["MATLAB", "Swift", "iOS", "NASA", "Data Analysis"],
    category: "Software",
    github: "",
    demo: "",
    featured: true,
    stages: [
      {
        label: "Eclipse Simulation (MATLAB)",
        status: "Feb 2024 - Aug 2025",
        summary: "Modeled eclipse simulations in MATLAB based on collected data, working with NASA engineers and leading heliophysicists in the field.",
        gallery: [
          { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph1.png", alt: "Eclipse simulation graph 1" },
          { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph2.png", alt: "Eclipse simulation graph 2" },
          { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherGraph3.png", alt: "Eclipse simulation graph 3" },
          { type: "image" as const, src: "/images/projects/SunSketcher/MatLabSunSketcherMoonGraph.png", alt: "Moon simulation graph" },
        ],
        deliverables: [
          "Eclipse simulations in MATLAB built from collected data",
          "Data analysis done in collaboration with NASA engineers and heliophysicists",
        ],
        role: "I modeled the eclipse simulations in MATLAB and worked with NASA engineers and heliophysicists on the data analysis.",
        issues: [],
      },
      {
        label: "iOS App (Swift)",
        status: "Feb 2024 - Aug 2025",
        summary: "A NASA-supported smartphone app that automatically photographs total solar eclipses for anyone in the path of totality. The images are precisely timed so researchers can use them to measure the Sun's size, shape, and internal dynamics.",
        gallery: [
          { type: "image" as const, src: "/images/projects/SunSketcher/IOS Development.jpeg", alt: "SunSketcher iOS development" },
        ],
        deliverables: [
          "Swift code that configures encrypted backup of the photos to servers",
        ],
        role: "I was a Junior iOS Developer on the project at Western Kentucky University. I programmed in Swift to configure the encrypted backup to servers.",
        issues: [],
      },
    ],
  },
  {
    id: 6,
    slug: "cyber-deck",
    title: "Cyber Deck",
    description: "A pocket AI memory device, three hardware generations deep: an ESP32 wearable HUD, then a Raspberry Pi 4 with fully local transcription, now a palm-sized Raspberry Pi Zero 2W field recorder — basically a smart microphone at this point. Near-final — just needs a 3D-printed enclosure.",
    image: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_InHand.jpg",
    gallery: [
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_InHand.jpg", alt: "Cyber Deck v3 (Raspberry Pi Zero 2W) held in hand — palm-sized" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_Components.jpg", alt: "Cyber Deck v3 components — 1.44in display HAT, lavalier mic, USB audio adapter" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_HardwareStack.jpg", alt: "Cyber Deck v3 hardware stack — display HAT, GPIO header, decoupling capacitors, battery" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_InHand.jpg", alt: "Cyber Deck v2 (Raspberry Pi 4) held in hand" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_StatusScreen.jpg", alt: "Cyber Deck v2 status screen — RAM, CPU, sync, Ollama" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_HardwareStack.jpg", alt: "Cyber Deck v2 hardware stack — Pi 4, touchscreen, UPS HAT" },
      { type: "image" as const, src: "/images/projects/Personal Projects/CyberGlass/image0.jpeg", alt: "Cyber Glass v1 (ESP32) prototype" },
    ],
    technologies: ["Raspberry Pi Zero 2W", "Raspberry Pi 4", "ESP32-S3", "Python", "faster-Whisper", "Ollama", "Syncthing"],
    category: "Personal",
    github: "",
    demo: "",
    featured: false,
    inProgress: true,
    stages: [
      {
        label: "V1 — Cyber Glass (ESP32)",
        status: "Retired",
        summary: "Wearable HUD prototype on an ESP32 — a transparent OLED meant to show live transcriptions and notes. The project that started the whole Cyber Deck lineage, retired once the ESP32 hit a hard compute ceiling.",
        gallery: [
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberGlass/image0.jpeg", alt: "Cyber Glass ESP32 prototype" },
        ],
        deliverables: [
          "Wearable HUD prototype — ESP32 driving a transparent OLED display",
          "Audio capture streamed over WiFi to a home Flask server for processing",
          "Working button input and display firmware",
        ],
        role: "Solo build — I wrote the full ESP32 firmware: audio capture, OLED display driver, a WiFi client talking to a Flask server at home, and button input handling. The original vision was a glasses attachment that could record conversations, transcribe them, and run GPS plus Edge AI locally on the glasses themselves.",
        issues: [
          {
            issue: "The ESP32 didn't have anywhere near enough compute to run speech transcription or an LLM locally — the whole \"Edge AI on the glasses\" vision was a hardware ceiling, not a software problem.",
            fix: "Confirmed there was no way to code around it — a microcontroller isn't going to run a language model. All intelligence had to live on a server at home, which meant the device only worked on home WiFi.",
          },
          {
            issue: "A device that only works on home WiFi isn't actually a memory device you can rely on out in the world.",
            fix: "Retired the ESP32 platform entirely and moved to a Raspberry Pi 4, which could run everything locally with no network dependency — the start of Cyber Deck v2.",
          },
        ],
      },
      {
        label: "V2 — Raspberry Pi 4",
        status: "Superseded",
        summary: "Pocket recorder on a Raspberry Pi 4 with fully local transcription and querying — no cloud, no server. Proved local AI could work, but the build was too bulky to actually carry around.",
        gallery: [
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_InHand.jpg", alt: "Cyber Deck v2 (Raspberry Pi 4) held in hand" },
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_StatusScreen.jpg", alt: "Cyber Deck v2 status screen — RAM, CPU, sync, Ollama" },
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v2/CyberDeck_V2_HardwareStack.jpg", alt: "Cyber Deck v2 hardware stack — Pi 4, touchscreen, UPS HAT" },
        ],
        deliverables: [
          "Pocket-sized recorder with fully on-device transcription (faster-Whisper)",
          "Local LLM (llama3.2 1B via Ollama) for summarization and querying",
          "Semantic search over past recordings via ChromaDB",
          "UPS-powered, auto-synced to my Obsidian vault via Syncthing",
          "First real recordings transcribed, indexed, and synced end-to-end — the core loop worked",
        ],
        role: "Solo build — I designed the on-device AI pipeline on a Raspberry Pi 4: wired up faster-Whisper for local speech-to-text, Ollama running llama3.2 1B for summarization and querying, ChromaDB for semantic search, a UPS HAT for power, and Syncthing to push everything to my Obsidian vault. The point was proving how much useful AI you can run on about $100 of hardware with no internet connection — and it's not a surveillance device: it doesn't record people without asking, it's a notes tool, not a wire.",
        issues: [
          {
            issue: "Whisper and the local LLM couldn't run at the same time in 4GB of RAM.",
            fix: "Restructured the pipeline to run everything sequentially instead of in parallel — transcribe, then summarize, one at a time.",
          },
          {
            issue: "GPIO conflicts between the touchscreen HAT and the UPS HAT took longer to debug than most of the software.",
            fix: "Worked through the pin conflicts HAT by HAT until both could coexist on the same header.",
          },
          {
            issue: "The finished build worked — first recordings were transcribed, indexed, and synced — but it was way too bulky to actually be a pocketable device.",
            fix: "That's what prompted the full switch to a Raspberry Pi Zero 2W for v3, targeting a genuinely palm-sized form factor.",
          },
        ],
      },
      {
        label: "V3 — Raspberry Pi Zero 2W",
        status: "Current — near-final",
        summary: "The finalized Cyber Deck — a palm-sized Raspberry Pi Zero 2W that does one job well: record reliably and hand audio to a laptop for transcription. Basically a smart microphone at this point. Just needs a 3D-printed enclosure.",
        gallery: [
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_InHand.jpg", alt: "Cyber Deck v3 (Raspberry Pi Zero 2W) held in hand — palm-sized" },
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_Components.jpg", alt: "Cyber Deck v3 components — 1.44in display HAT, lavalier mic, USB audio adapter" },
          { type: "image" as const, src: "/images/projects/Personal Projects/CyberDeck v3/CyberDeck_V3_HardwareStack.jpg", alt: "Cyber Deck v3 hardware stack — display HAT, GPIO header, decoupling capacitors, battery" },
        ],
        deliverables: [
          "Palm-sized, record-only field recorder on a Raspberry Pi Zero 2W",
          "Crash-safe WAV capture — periodically rewrites the file header so a power loss mid-recording leaves a valid, playable file",
          "4 mic-reactive \"vibe\" screens (green bar, hacker rain, waves, face) plus a full diagnostics view on a 1.44\" LCD",
          "PiSugar 2 UPS + RTC for battery power",
          "Power-aware Syncthing sync — only syncs on home WiFi with battery at 30% or above, fails safe to paused",
          "Basically a smart microphone at this point: record reliably, hand the WAV to a laptop, done",
        ],
        role: "Solo build — I rearchitected the whole system from scratch for the Zero 2W around one hard rule: recording is the sacred real-time task, and nothing else — display, sync, status polling — is ever allowed to interrupt it. Wrote the threaded Python app (audio monitor, display renderer, sync guard), the ST7735S display driver, the 4 mic-reactive UI screens, and the power/network-aware sync gate.",
        issues: [
          {
            issue: "Porting the same faster-Whisper + ChromaDB stack from v2 onto the Zero 2W's 512MB of RAM caused repeated OOM kills and brownouts mid-recording.",
            fix: "Cut local transcription entirely. The Pi's only job now is capturing audio reliably and handing WAVs to a laptop over Syncthing — all ML moved off-device, no heavy dependencies, no swapfile needed.",
          },
          {
            issue: "The display driver claimed a GPIO pin the kernel already owned, crashing on startup with `lgpio.error: 'GPIO busy'`.",
            fix: "Traced it to Raspberry Pi OS's default `dtparam=spi=on`, which keeps CE0 kernel-owned. Switching to `dtoverlay=spi0-0cs` in `/boot/firmware/config.txt` frees it for manual GPIO control — automated the fix in the setup script so it's not a one-off manual step.",
          },
          {
            issue: "A mic-reconnect watchdog bug — if the USB mic dropped out, the app retried reconnecting exactly once, then silently gave up and kept running with no audio input.",
            fix: "Fixed the watchdog to keep retrying indefinitely instead of giving up after one attempt, since a silent no-audio failure defeats the entire point of a recorder.",
          },
          {
            issue: "Hot-plugging the mic while running on battery power had caused a brownout before.",
            fix: "Added a startup check that verifies a capture device exists before the app runs at all — it refuses to start (with a clear error) rather than silently recording dead air.",
          },
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "pmr-robot",
    title: "PMR Robot",
    description: "ENED 1002c class project — a LEGO Mindstorms EV3 Prototype Mover Robot (PMR) that autonomously follows a closed-loop line path, picks up bins of shredded material, classifies them by weight, and delivers them to the correct drop-off location.",
    image: "/images/projects/PMR/Subtask2Finalpicture.jpg",
    gallery: [
      { type: "image" as const, src: "/images/projects/PMR/Subtask2Finalpicture.jpg", alt: "PMR Robot final" },
      { type: "image" as const, src: "/images/projects/PMR/Subtask2Finalpicture2.jpg", alt: "PMR Robot final 2" },
      { type: "image" as const, src: "/images/projects/PMR/Subtask2picture.jpg", alt: "PMR Robot subtask 2" },
      { type: "image" as const, src: "/images/projects/PMR/Subtask1picture.png", alt: "PMR Robot subtask 1" },
      { type: "image" as const, src: "/images/projects/PMR/Subtask1picture2.png", alt: "PMR Robot subtask 1 alt" },
      { type: "image" as const, src: "/images/projects/PMR/NewLiftMechanism.jpg", alt: "New lift mechanism" },
      { type: "image" as const, src: "/images/projects/PMR/DesignProcess.jpg", alt: "Design process" },
      { type: "image" as const, src: "/images/projects/PMR/DesignProcess2.jpg", alt: "Design process 2" },
      { type: "image" as const, src: "/images/projects/PMR/DesignProcess3.jpg", alt: "Design process 3" },
    ],
    technologies: ["LEGO Mindstorms EV3", "LabVIEW", "Robotics", "Autonomous Systems"],
    category: "Hardware",
    github: "",
    demo: "",
    featured: false,
    details: {
      deliverables: [
        "Autonomous closed-loop line following via dual EV3 color sensors, handling both solid and dashed track lines",
        "Ultrasonic-triggered object detection and forklift-style pickup with chopstick forks",
        "Gyro-based weight classification distinguishing organic vs. metal bins",
        "Color-coded drop-off at 2 zones, then autonomous return to the start line",
        "Mean lap time of 33.69s with an 85% clean-run rate (17/20 trials) across 20 timed test runs",
      ],
      role: "I was Lead Programmer on a 4-person team (Baolong Phan — design & manufacturing, Ethan Myhal — testing & research, Andrew Sullivan — documentation). I designed and implemented the robot's full LabVIEW state machine — NAVIGATE, DETECT BOX, PICKUP, CLASSIFY WEIGHT, NAVIGATE TO DROP-OFF, DEPOSIT, and RETURN TO LINE — as a single master VI, and tuned every sensor threshold used to trigger transitions between states.",
      roleDetails: [
        "Programmed dual-sensor differential steering for line following (left sensor sees black → turn left, right → turn right, both → gap/intersection handling)",
        "Tuned the ultrasonic detection threshold (tested at 15cm and 10cm before settling on 5cm) for reliable pickup triggering",
        "Programmed the pickup sequence (stop → close forks → raise to carry height → confirm grip via motor stall detection) and tuned grab power (tested at 25 and 20 before settling on 40)",
        "Implemented gyro-based weight classification, setting the tilt-rate threshold that separates organic from metal bins",
        "Programmed color-zone detection for drop-off routing and the deposit/return sequences",
        "Ran and analyzed the Activity 9 statistical testing — 20 trials each for correction rate and lap time",
      ],
      issues: [
        {
          issue: "A single color sensor couldn't reliably follow dashed sections of the track — it lost the line at gaps and didn't recover consistently.",
          fix: "Rewrote the line-following logic around two color sensors instead of one, letting the robot detect which side it had drifted off the line and actively correct instead of stopping to search.",
        },
        {
          issue: "The robot would stop dead whenever both sensors saw black at once (intersections and wide gaps), which the original two-state steering logic didn't handle.",
          fix: "Added a dedicated case to the state machine for the dual-black condition instead of letting it fall through to the default stop behavior.",
        },
        {
          issue: "After depositing a box, the forklift would sometimes re-detect and re-pick it up.",
          fix: "Traced it to the arms not opening fully after deposit — extended the arm-open sequence to its full range so the box clears the forks completely before the robot backs away.",
        },
        {
          issue: "Line following worked in isolation and the pickup mechanism worked in isolation, but running them together on a live track surfaced failures neither subsystem test caught.",
          fix: "Moved to full end-to-end integration testing earlier in the schedule instead of validating subsystems separately — the approach behind our Activity 9 statistical testing (33.69s mean lap time, 85% clean-run rate).",
        },
      ],
    },
  },
  {
    id: 12,
    slug: "trew-label-printer-station",
    title: "Networked Label Printing Station (TREW Automation)",
    description: "A Raspberry Pi bridge that puts an old HellermannTyton TT230SM label printer on the office network, so engineers can batch-print electrical device labels from a spreadsheet instead of the manual, one-off laptop workflow.",
    image: "",
    gallery: [],
    technologies: ["Raspberry Pi", "Linux", "RS232", "MAX3232", "Networking", "Python", "HellermannTyton TT230SM"],
    category: "Hardware",
    github: "",
    demo: "",
    featured: false,
    stages: [
      {
        label: "Label Station",
        status: "Completed · Co-op project (Fall 2026)",
        summary: "Device and binder labels were printed through a laptop running 20-year-old printer software. The laptop had to be powered on, unlocked, and babysat for every print job. I wanted an always-on, low-power device that connects the printer straight to WiFi.",
        gallery: [],
        deliverables: [
          "Raspberry Pi driving the HellermannTyton TT230SM over RS232 through a MAX3232 level shifter",
          "Read-only SD card so a power loss cannot corrupt the filesystem",
          "2200uF electrolytic capacitor in parallel with a 100nF ceramic on the Pi power bus, for brown-out protection and to smooth signal bursts",
          "Prints to the Trew device-label standard (1.75 in x 3 in: device name, panel, device type)",
          "An engineer enters label fields in a spreadsheet and sends the job over WiFi, and the station formats and prints several labels at once",
          "Built, troubleshot, and calibrated in a day. It replaced the manual laptop workflow, and I wrote it up as a V2.0 Label Station guide",
        ],
        role: "I designed and built the whole station: the RS232 wiring and level shifting, the power protection, the read-only Pi setup, and the software that takes a spreadsheet of label fields and prints them.",
        issues: [
          {
            issue: "I first planned an ESP32 as the network bridge, but the ESP32 cannot act as a USB host for the old printer.",
            fix: "I bypassed USB and drove the printer over its RS232 port instead. RS232 is a +/-12V signal, so it needs a MAX3232 level shifter.",
          },
          {
            issue: "The MAX3232 level shifter had about a week of shipping lead time.",
            fix: "To avoid the wait and simplify the design, I switched to a spare Raspberry Pi.",
          },
        ],
      },
    ],
  },
];

export const experienceData = [
  {
    id: 0,
    title: "Electrical Controls Engineering Co-op",
    company: "TREW Automation",
    location: "West Chester, OH",
    period: "Aug 2026 - Present",
    description: "1st co-op at an automation and controls engineering firm, focused on electrical drawings and design.",
    achievements: [
      "Created Ethernet and ASi network diagrams, power distribution layouts, and preliminary panel location and FLA drawings in AutoCAD Electrical for large warehouse automation projects, including Symbotic, Medline, Berkshire Grey, Amazon, and TJX.",
      "Set up motor power distribution across several control panels by placing MDR cards and keeping 5 to 7 motors per circuit, and completed full ASi gateway networks with 10 gateways and 19 networks on a single panel, on a structured 192.168.x.x IP scheme.",
      "Designed and built a Raspberry Pi label printing station that replaced a manual laptop workflow, and applied customer redlines to schematics and bills of materials.",
    ],
  },
  {
    id: 1,
    title: "Junior Tractive Battery Engineer",
    company: "Bearcats Electric Racing",
    location: "University of Cincinnati",
    period: "Aug 2025 - Present",
    description: "Supporting the design and integration of high-voltage battery systems for a Formula SAE electric race car.",
    achievements: [
      "Won 1st Place (Student Organization category) at CEAS Expo 2026, presented by Marmon Holdings",
      "Completed EV4 CAN DAQ system — Raspberry Pi with CAN HAT reads live frames from can0 at 500 kbps, decodes signals via DBC files using cantools, logs timestamped CSVs, streams batched data to InfluxDB Cloud, and visualizes live telemetry in Grafana dashboards",
      "Designed temperature monitoring system for battery cell thermal validation",
      "Drafted busbar and fusible link drawings for overcurrent protection",
      "Validated fusible link dimensions using oscilloscope measurements",
    ],
  },
  {
    id: 2,
    title: "Junior iOS Developer",
    company: "SunSketcher - Western Kentucky University",
    location: "NASA-supported Project",
    period: "Feb 2024 - Aug 2025",
    description: "Contributed to a NASA-supported citizen science app for photographing solar eclipses.",
    achievements: [
      "Programmed in Swift to configure encrypted backup to servers",
      "Modeled eclipse simulations in MATLAB with NASA engineers",
      "Collaborated with leading heliophysicists on data analysis",
    ],
  },
  {
    id: 3,
    title: "Crew Member",
    company: "Wendy's",
    location: "Alexandria, Kentucky",
    period: "Mar 2025 - Present",
    description: "Providing fast, friendly service in a high-volume restaurant setting.",
    achievements: [
      "Increased feedback survey amount by 125%",
      "Awarded first-ever Employee of the Month at the store",
      "Maintained 97-99% cleanliness score consistently",
    ],
  },
  {
    id: 4,
    title: "Team Leader",
    company: "Technology Student Association",
    location: "Campbell County High School",
    period: "Aug 2023 - May 2025",
    description: "Led a team in Engineering, Coding, and CAD design competitions at regional, state, and national levels.",
    achievements: [
      "Led team through regional, state, and national TSA competitions",
      "Coordinated task assignments, deadlines, and practice sessions",
      "Mentored teammates in competitive STEM environment",
    ],
  },
];

export const testimonialsData: {
  id: number;
  name: string;
  relationship: string;
  rating: number;
  comment: string;
  date: string;
}[] = [
  {
    id: 1,
    name: "Peter Bohlen",
    relationship: "Teammate",
    rating: 5,
    comment: "Extremely proactive in seeking out action items to assist the electronics, battery and powertrain teams of Bearcats Electric Racing. A self stater who seeks out connections with other engineers who can offer a new perspective. Extremely diligent in his areas of interest",
    date: "2026-06",
  },
  {
    id: 2,
    name: "DenZell Wallace",
    relationship: "Teammate",
    rating: 5,
    comment: "Yegor is the ideal engineer, friend, and teammate. He consistently brings a positive energy that lights up any room. Beyond being incredibly approachable, he is exceptionally sharp. You can give Yegor almost any challenge, and he will either master it instantly or quickly learn what's needed to execute it flawlessly. Yegor is a standout individual and an incredibly talented young engineer—any team, company, or school would be fortunate to have him!",
    date: "2026-08",
  },
];


export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Feedback", href: "#feedback" },
  { name: "Contact", href: "#contact" },
];
