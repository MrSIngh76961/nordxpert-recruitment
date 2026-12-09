import { Job, TradeCategory } from "@/types";

export const TRADE_CATEGORIES: {
  name: TradeCategory;
  slug: string;
  description: string;
  openRolesLabel: string;
}[] = [
  {
    name: "Welding",
    slug: "Welding",
    description:
      "TIG, MIG/MAG, Stick, and Orbital welders certified to EN ISO 9606-1 for structural, shipbuilding, and pressure vessel projects.",
    openRolesLabel: "TIG / MIG / Orbital",
  },
  {
    name: "CNC Operators",
    slug: "CNC Operators",
    description:
      "3-axis and 5-axis CNC machinists, Heidenhain, Fanuc, and Siemens Sinumerik programmers for precision European manufacturing.",
    openRolesLabel: "Milling & Turning",
  },
  {
    name: "Pipefitters",
    slug: "Pipefitters",
    description:
      "Isometric pipefitters and industrial piping specialists for petrochemical plants, offshore yards, and energy infrastructure.",
    openRolesLabel: "Isometrics & Process",
  },
  {
    name: "Electrical Technicians",
    slug: "Electrical Technicians",
    description:
      "Industrial electricians, PLC/SCADA technicians, and marine electrical installers for factory automation and energy grids.",
    openRolesLabel: "PLC & High Voltage",
  },
  {
    name: "Mechanical Workers",
    slug: "Mechanical Workers",
    description:
      "Industrial millwrights, heavy machinery assemblers, and maintenance mechanics for turbines, cranes, and production lines.",
    openRolesLabel: "Assembly & Maintenance",
  },
];

export const JOBS: Job[] = [
  {
    id: "job-1",
    slug: "certified-tig-pipe-welder-rotterdam",
    reference: "NX-2026-104",
    title: "Certified TIG / Orbital Pipe Welder (Stainless Steel)",
    category: "Welding",
    location: "Rotterdam",
    country: "Netherlands",
    employmentType: "Contract",
    experienceLevel: "Senior (5+ yrs)",
    salaryRange: "€34 – €40 / hr",
    featured: true,
    postedDate: "2026-12-04",
    shortDescription:
      "Join a major petrochemical & process piping turnaround in the Port of Rotterdam. Valid EN ISO 9606-1 (141) and VCA required.",
    overview:
      "We are seeking experienced TIG (141) and orbital pipe welders for a long-term industrial piping project at a Tier-1 petrochemical facility in Rotterdam, Netherlands. You will work on high-purity stainless steel and duplex process lines under strict NDT/X-ray inspection standards.",
    projectInfo:
      "Major European energy infrastructure expansion with modern workshop facilities, full PPE provision, and dedicated site coordination.",
    responsibilities: [
      "Perform high-precision TIG root and fill/cap welds on stainless steel (316L) and duplex piping (DN25 to DN400).",
      "Read and interpret complex isometric drawings and welding procedure specifications (WPS).",
      "Prepare pipe bevels, purge lines with argon, and ensure 100% X-ray/NDT pass rate.",
      "Collaborate closely with certified pipefitters and QA/QC welding inspectors.",
      "Maintain strict adherence to European industrial safety (VCA) and site cleanliness standards.",
    ],
    requirements: [
      "Minimum 5 years of documented industrial pipe welding experience in petrochemical, food/pharma, or offshore sectors.",
      "Proven ability to pass 6G / H-L045 X-ray weld test upon site mobilization.",
      "Fluent reading of isometric drawings and WPS tolerances.",
      "EU citizenship or valid Dutch/EU work authorization.",
    ],
    certifications: [
      "Valid EN ISO 9606-1 (141 TIG) Stainless Steel / Carbon",
      "VCA Basic or VCA VOL (or SCC equivalent)",
      "PED / ASME IX certification is a strong advantage",
    ],
    languages: ["English (B1+)", "Dutch or German (helpful)"],
    additionalInfo: {
      workingHours: "40–50 hours/week (Monday–Friday, optional Saturday overtime)",
      contractDuration: "9 months with extension options",
      startDate: "Immediate / Within 2 weeks",
      benefits: [
        "Single-room furnished accommodation near site arranged by employer",
        "Travel allowance & weekly rotational flights/mileage support",
        "Full certified FR/ATEX PPE and welding gear provided",
        "Weekly or bi-weekly transparent European payroll",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Do you hold a valid EN ISO 9606-1 (141) certificate for stainless steel?",
        type: "yesno",
        required: true,
      },
      {
        id: "q2",
        question: "Which welding positions and pipe diameters have you worked with most recently?",
        type: "text",
        required: true,
        placeholder: "e.g., 6G / H-L045 on DN50–DN300 316L stainless steel",
      },
      {
        id: "q3",
        question: "Do you have a valid VCA / SCC safety certificate?",
        type: "select",
        options: ["Yes, valid VCA/SCC", "Expired, willing to renew", "No, willing to obtain"],
        required: true,
      },
    ],
  },
  {
    id: "job-2",
    slug: "5-axis-cnc-miller-munich",
    reference: "NX-2026-109",
    title: "5-Axis CNC Milling Machinist (Heidenhain)",
    category: "CNC Operators",
    location: "Munich",
    country: "Germany",
    employmentType: "Permanent",
    experienceLevel: "Mid Level (3-5 yrs)",
    salaryRange: "€4,200 – €5,100 / month",
    featured: true,
    postedDate: "2026-12-06",
    shortDescription:
      "Operate and program DMG MORI 5-axis machining centers using Heidenhain iTNC 530 / TNC 640 for aerospace & precision components.",
    overview:
      "A leading German precision engineering manufacturer near Munich is expanding its high-tolerance machining division. We are looking for a skilled 5-Axis CNC Miller who can independently set up, program, and run small-to-medium batch aerospace and medical-grade metal parts.",
    projectInfo:
      "Climate-controlled modern production facility equipped with DMG MORI and Hermle 5-axis centers, automated pallet changers, and digital tool management.",
    responsibilities: [
      "Set up, program, and operate 5-axis CNC milling machines (Heidenhain TNC 640 / iTNC 530).",
      "Read complex 2D/3D CAD technical drawings and GD&T tolerances (down to ±0.005 mm).",
      "Select cutting tools, define clamping strategies, and optimize feeds/speeds.",
      "Perform in-process dimensional inspection using micrometers, height gauges, and CMM probes.",
      "Maintain tooling records and perform routine operator-level machine maintenance.",
    ],
    requirements: [
      "3+ years of hands-on 5-axis CNC milling experience in precision manufacturing.",
      "Strong proficiency with Heidenhain controls (Siemens Sinumerik is an asset).",
      "Solid understanding of GD&T, surface roughness requirements, and aluminum/titanium/stainless alloys.",
      "Reliability, precision mindset, and willingness to work a 2-shift rotation.",
    ],
    certifications: [
      "Vocational qualification as Zerspanungsmechaniker / CNC Machinist (or equivalent EU trade diploma)",
      "Crane / overhead hoist operator license (optional)",
    ],
    languages: ["German (B1+) or English (B2) with willingness to learn German"],
    additionalInfo: {
      workingHours: "38.5 hours/week (2-shift pattern: early/late)",
      contractDuration: "Permanent German employment contract (Unbefristet)",
      startDate: "January 2027",
      benefits: [
        "Direct permanent German contract with 30 days paid annual leave",
        "Shift premiums, holiday bonus (Urlaubsgeld), and Christmas bonus",
        "Relocation assistance & initial housing support in Bavaria",
        "German language courses sponsored by employer",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Which CNC control systems are you able to program directly at the machine?",
        type: "text",
        required: true,
        placeholder: "e.g., Heidenhain TNC 640, iTNC 530, Siemens 840D",
      },
      {
        id: "q2",
        question: "Are you comfortable working a 2-shift rotation in Munich?",
        type: "yesno",
        required: true,
      },
    ],
  },
  {
    id: "job-3",
    slug: "industrial-isometric-pipefitter-antwerp",
    reference: "NX-2026-112",
    title: "Industrial Isometric Pipefitter",
    category: "Pipefitters",
    location: "Antwerp",
    country: "Belgium",
    employmentType: "Project-Based",
    experienceLevel: "Senior (5+ yrs)",
    salaryRange: "€32 – €38 / hr",
    featured: true,
    postedDate: "2026-12-03",
    shortDescription:
      "Prefabrication and on-site installation of carbon and stainless steel process piping from isometric drawings in Antwerp's chemical cluster.",
    overview:
      "Nordxpert is recruiting experienced Industrial Pipefitters for a major chemical plant modernization in Antwerp, Belgium. You will work in two-person fitter/welder teams to fabricate, align, and bolt high-pressure process lines.",
    projectInfo:
      "Multi-month industrial plant expansion in the Port of Antwerp with structured shift planning and dedicated site engineering support.",
    responsibilities: [
      "Read and interpret complex isometric drawings, P&IDs, and spool sheets.",
      "Measure, cut, bevel, fit, and tack-weld carbon steel and stainless steel pipework.",
      "Install flanges, valves, supports, hangers, and expansion joints according to torque specs.",
      "Perform flange management and assist with hydrostatic pressure testing.",
      "Follow strict chemical-site LOTO (Lockout/Tagout) and VCA safety procedures.",
    ],
    requirements: [
      "Minimum 5 years of experience as an industrial/isometric pipefitter in chemical, oil & gas, or power plants.",
      "Ability to calculate offsets, 45°/90° bends, and pipe lengths independently.",
      "Valid driver's license (Category B) preferred for local site commute.",
    ],
    certifications: [
      "Valid VCA Basic or VCA VOL",
      "Flange Torque & Tensioning certificate (WFPr / EN 1591-4) is a major plus",
    ],
    languages: ["English (B1+) or Dutch"],
    additionalInfo: {
      workingHours: "40–48 hours/week",
      contractDuration: "6–12 months project-based",
      startDate: "Immediate",
      benefits: [
        "Private accommodation within 25 minutes of Antwerp port",
        "Company transport or mileage reimbursement",
        "All specialized fitting tools and PPE provided",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Can you read isometric drawings and calculate 45-degree rolling offsets independently?",
        type: "yesno",
        required: true,
      },
      {
        id: "q2",
        question: "Do you hold a valid EN 1591-4 Flange Management certificate?",
        type: "select",
        options: ["Yes", "No, but experienced with flange torqueing", "No"],
        required: true,
      },
    ],
  },
  {
    id: "job-4",
    slug: "industrial-electrical-technician-gothenburg",
    reference: "NX-2026-118",
    title: "Industrial Electrical & Automation Technician",
    category: "Electrical Technicians",
    location: "Gothenburg",
    country: "Sweden",
    employmentType: "Full-Time",
    experienceLevel: "Mid Level (3-5 yrs)",
    salaryRange: "€3,900 – €4,600 / month",
    featured: true,
    postedDate: "2026-12-07",
    shortDescription:
      "Install, wire, and commission automated manufacturing lines, control cabinets, and PLC/sensor networks in Western Sweden.",
    overview:
      "Join a fast-growing Nordic industrial automation integrator based in Gothenburg. You will be responsible for electrical panel installation, field wiring, motor/drive commissioning, and troubleshooting on modern automotive and battery-manufacturing lines.",
    projectInfo:
      "Clean, high-tech industrial assembly environment with cutting-edge Siemens & ABB automation systems.",
    responsibilities: [
      "Read EPLAN electrical schematics, cable schedules, and loop diagrams.",
      "Wire control cabinets, frequency converters (VFD), servo drives, and field I/O boxes.",
      "Install cable trays, industrial sensors, safety light curtains, and emergency stop circuits.",
      "Support PLC/SCADA engineers during I/O testing, cold commissioning, and FAT/SAT.",
      "Document red-line schematic changes and perform insulation/continuity testing.",
    ],
    requirements: [
      "3+ years of industrial electrical installation or automation maintenance experience.",
      "Strong command of EPLAN / IEC electrical symbols and industrial safety standards.",
      "Experience with Siemens S7-1500, Profibus/Profinet, or ABB drives.",
    ],
    certifications: [
      "EU-recognized Electrical Technician diploma / trade license",
      "SSG Entre (or willingness to complete online before mobilization)",
    ],
    languages: ["English (B2)", "Swedish (asset, not required)"],
    additionalInfo: {
      workingHours: "40 hours/week (Monday–Friday)",
      contractDuration: "Full-time with long-term Nordic placement",
      startDate: "February 2027",
      benefits: [
        "Swedish collective agreement protections & pension contributions",
        "Furnished apartment support during initial 6 months",
        "Paid Swedish safety training (SSG Entre, Hot Works if needed)",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Are you experienced in reading EPLAN schematics and wiring industrial control cabinets?",
        type: "yesno",
        required: true,
      },
      {
        id: "q2",
        question: "Which PLC or drive systems have you worked with during commissioning?",
        type: "text",
        required: true,
        placeholder: "e.g., Siemens TIA Portal / S7-1500, ABB ACS880, Rockwell",
      },
    ],
  },
  {
    id: "job-5",
    slug: "heavy-mechanical-millwright-stavanger",
    reference: "NX-2026-121",
    title: "Industrial Mechanical Technician / Millwright",
    category: "Mechanical Workers",
    location: "Stavanger",
    country: "Norway",
    employmentType: "Contract",
    experienceLevel: "Senior (5+ yrs)",
    salaryRange: "€36 – €43 / hr",
    featured: false,
    postedDate: "2026-12-01",
    shortDescription:
      "Overhaul, laser alignment, and mechanical assembly of heavy rotating equipment, pumps, and hydraulic systems in Norway.",
    overview:
      "We are seeking an experienced Mechanical Technician / Millwright for an onshore marine and energy workshop in Stavanger, Norway. You will disassemble, inspect, overhaul, and precision-align heavy rotating equipment.",
    projectInfo:
      "Established Norwegian marine & offshore service yard operating to NORSOK standards with modern metrology and balancing equipment.",
    responsibilities: [
      "Overhaul centrifugal pumps, industrial gearboxes, compressors, and hydraulic winches.",
      "Perform laser shaft alignment and precision bearing fitting.",
      "Interpret mechanical assembly drawings, tolerances, and hydraulic schematics.",
      "Conduct vibration checks and pre-delivery mechanical run tests.",
    ],
    requirements: [
      "5+ years of heavy mechanical maintenance or millwright experience.",
      "Proficiency with laser alignment tools (e.g., Prüftechnik / SKF) and precision measuring instruments.",
      "EU/EEA passport or valid Norwegian work permit.",
    ],
    certifications: [
      "Fagbrev / EU Mechanical Trade Certificate",
      "Overhead crane & rigging certificate (G4 / G11) is advantageous",
    ],
    languages: ["English (B2)", "Norwegian (advantage)"],
    additionalInfo: {
      workingHours: "37.5–45 hours/week (rotation options available)",
      contractDuration: "6 months + extension",
      startDate: "January 2027",
      benefits: [
        "Norwegian-standard hourly pay + holiday pay (Feriepenger 10.2%)",
        "Single accommodation in Stavanger covered",
        "Rotation flight allowance every 4–6 weeks",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Do you have hands-on experience with laser shaft alignment and rotating equipment overhaul?",
        type: "yesno",
        required: true,
      },
      {
        id: "q2",
        question: "Do you hold an EU/EEA passport or valid Norwegian work authorization?",
        type: "yesno",
        required: true,
      },
    ],
  },
  {
    id: "job-6",
    slug: "cnc-turning-lathe-specialist-eindhoven",
    reference: "NX-2026-125",
    title: "CNC Turning / Multi-Tasking Lathe Specialist (Fanuc)",
    category: "CNC Operators",
    location: "Eindhoven",
    country: "Netherlands",
    employmentType: "Full-Time",
    experienceLevel: "Mid Level (3-5 yrs)",
    salaryRange: "€3,600 – €4,300 / month",
    featured: false,
    postedDate: "2026-12-05",
    shortDescription:
      "Program and run Mazak & Okuma multi-axis turning centers with driven tools for high-tech semiconductor equipment parts.",
    overview:
      "Located in the Brainport Eindhoven high-tech region, our client manufactures ultra-clean components for semiconductor and analytical systems. We are hiring a CNC Turning Specialist comfortable with Fanuc or Mazatrol controls.",
    projectInfo:
      "High-cleanliness machining facility with climate control, modern tool presetting, and supportive engineering culture.",
    responsibilities: [
      "Set up and operate multi-axis CNC lathes with live tooling and sub-spindles.",
      "Adjust offsets, edit G-code/Fanuc programs, and verify first-article parts.",
      "Work with stainless steel, Inconel, and precision aluminum alloys.",
      "Maintain strict cleanliness and surface-finish standards.",
    ],
    requirements: [
      "3+ years of CNC turning experience (driven tools / Y-axis preferred).",
      "Strong G-code literacy and familiarity with Fanuc or Mazatrol.",
      "Attention to detail and pride in producing zero-defect parts.",
    ],
    certifications: ["MBO Level 3/4 Precision Machining or equivalent EU trade certificate"],
    languages: ["English (B1+)"],
    additionalInfo: {
      workingHours: "40 hours/week (Day shift or 2-shift)",
      contractDuration: "Full-time with permanent conversion after 6 months",
      startDate: "Immediate",
      benefits: [
        "Competitive Dutch salary + 8.33% holiday allowance",
        "25 vacation days + 13 ADV days",
        "Housing support & BSN registration assistance",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Have you operated CNC lathes with driven tools (live tooling) and sub-spindles?",
        type: "yesno",
        required: true,
      },
    ],
  },
  {
    id: "job-7",
    slug: "mig-mag-structural-welder-hamburg",
    reference: "NX-2026-129",
    title: "MIG/MAG & Flux-Cored Structural Welder (135/136)",
    category: "Welding",
    location: "Hamburg",
    country: "Germany",
    employmentType: "Full-Time",
    experienceLevel: "Mid Level (3-5 yrs)",
    salaryRange: "€28 – €33 / hr",
    featured: false,
    postedDate: "2026-12-02",
    shortDescription:
      "Heavy steel fabrication and shipbuilding sub-assembly welding using 135/136 processes in Hamburg.",
    overview:
      "Join an established maritime and heavy steel fabrication yard in Hamburg. You will weld thick structural steel plates, crane booms, and hull sub-assemblies using 135 (MAG) and 136 (Flux-Cored) processes.",
    projectInfo:
      "Large covered shipbuilding and heavy steel assembly halls in Hamburg port area.",
    responsibilities: [
      "Perform multi-pass fillet and butt welds (PB, PC, PF) on structural steel (S355).",
      "Read structural welding symbols according to EN ISO 2553.",
      "Pre-heat plates, grind inter-pass layers, and ensure UT/MT inspection compliance.",
    ],
    requirements: [
      "3+ years of heavy steel or shipyard welding experience.",
      "Ability to weld vertical-up (PF) and overhead (PE) multi-pass joints.",
    ],
    certifications: [
      "Valid EN ISO 9606-1 (135 / 136) FM1/FM2",
      "SCC / VCA certificate is a plus",
    ],
    languages: ["English (A2+) or German (A2+)"],
    additionalInfo: {
      workingHours: "40–45 hours/week",
      contractDuration: "Long-term full-time",
      startDate: "Immediate",
      benefits: [
        "German employment contract with full social security & health insurance",
        "Furnished accommodation arranged near Hamburg",
        "All welding helmets (3M Speedglas) and FR clothing provided",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Do you have valid 135/136 certifications in PF (vertical-up) position?",
        type: "yesno",
        required: true,
      },
    ],
  },
  {
    id: "job-8",
    slug: "marine-electrical-installer-turku",
    reference: "NX-2026-134",
    title: "Marine & Shipyard Electrical Installer",
    category: "Electrical Technicians",
    location: "Turku",
    country: "Finland",
    employmentType: "Contract",
    experienceLevel: "Entry Level (1-2 yrs)",
    salaryRange: "€26 – €31 / hr",
    featured: false,
    postedDate: "2026-11-29",
    shortDescription:
      "Cable pulling, tray installation, switchboard termination, and marine lighting installation on modern cruise & ice-class vessels.",
    overview:
      "Our Finnish shipbuilding partner in Turku is expanding its electrical outfitting teams. Great opportunity for motivated electricians with 1–3+ years of experience looking to build a career in Nordic marine engineering.",
    projectInfo:
      "World-class shipyard in Turku, Finland with modern heated vessel blocks and structured safety culture.",
    responsibilities: [
      "Install marine cable trays, penetrations (Roxtec), and bulkhead glands.",
      "Pull, dress, and terminate power, lighting, and automation cables.",
      "Connect cabin distribution boards, navigation equipment, and fire-alarm loops.",
    ],
    requirements: [
      "1–2+ years of electrical installation experience (marine, industrial, or commercial).",
      "Ability to read marine deck plans and cable termination lists.",
    ],
    certifications: [
      "Electrical trade qualification",
      "Finnish Occupational Safety Card (Työturvallisuuskortti) — can be completed on arrival",
    ],
    languages: ["English (B1)"],
    additionalInfo: {
      workingHours: "40 hours/week + optional overtime",
      contractDuration: "12 months",
      startDate: "January 2027",
      benefits: [
        "Single-room accommodation in Turku arranged",
        "Safety training and Finnish tax registration support",
        "Warm winter workwear and tools provided",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Have you worked with marine cable glands / Roxtec penetrations before?",
        type: "select",
        options: ["Yes, extensively", "Some experience", "No, but eager to learn"],
        required: true,
      },
    ],
  },
  {
    id: "job-9",
    slug: "wind-turbine-mechanical-assembler-esbjerg",
    reference: "NX-2026-139",
    title: "Offshore Wind Mechanical Assembly Technician",
    category: "Mechanical Workers",
    location: "Esbjerg",
    country: "Denmark",
    employmentType: "Project-Based",
    experienceLevel: "Mid Level (3-5 yrs)",
    salaryRange: "€33 – €39 / hr",
    featured: false,
    postedDate: "2026-12-08",
    shortDescription:
      "Pre-assembly, torqueing, and mechanical fit-out of wind turbine nacelles and tower internals at Esbjerg Port.",
    overview:
      "Support Europe's offshore wind transition at the Port of Esbjerg, Denmark. You will work in specialized pre-assembly teams preparing turbine nacelles, hubs, and tower internals prior to vessel load-out.",
    projectInfo:
      "High-safety renewable energy marshalling port with state-of-the-art hydraulic torqueing and lifting equipment.",
    responsibilities: [
      "Assemble mechanical sub-components inside wind turbine nacelles and tower sections.",
      "Perform hydraulic bolt torqueing and tensioning using Hytorc / Enerpac tooling.",
      "Inspect mechanical clearances, seals, and lubrication systems.",
    ],
    requirements: [
      "3+ years of heavy mechanical assembly, wind energy, or industrial maintenance experience.",
      "Strong mechanical aptitude and strict adherence to torque logs and QA checklists.",
    ],
    certifications: [
      "GWO Basic Safety Training (Working at Heights, Manual Handling) — strongly preferred",
      "Mechanical trade background",
    ],
    languages: ["English (B1+)"],
    additionalInfo: {
      workingHours: "40–48 hours/week",
      contractDuration: "8 months",
      startDate: "February 2027",
      benefits: [
        "Danish labor standards & transparent hourly rates",
        "Private accommodation in Esbjerg",
        "GWO refresher support if required",
      ],
    },
    screeningQuestions: [
      {
        id: "q1",
        question: "Do you hold valid GWO Basic Safety Training certificates?",
        type: "select",
        options: ["Yes, full GWO BST", "Partially valid", "No, willing to complete"],
        required: true,
      },
    ],
  },
];

export function getJobBySlug(slug: string): Job | undefined {
  return JOBS.find((job) => job.slug === slug);
}

export function getRelatedJobs(currentJob: Job, limit = 3): Job[] {
  const sameCategory = JOBS.filter(
    (j) => j.id !== currentJob.id && j.category === currentJob.category
  );
  const others = JOBS.filter(
    (j) => j.id !== currentJob.id && j.category !== currentJob.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
