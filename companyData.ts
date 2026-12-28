import { ServiceItem, IndustryItem } from '../types';

export const COMPANY_INFO = {
  name: 'RisingJet Automation Solutions Pvt. Ltd.',
  shortName: 'RisingJet',
  tagline: 'Intelligent Coding. Smart Counting. Automated Compliance.',
  slogan: 'Beyond Printing. Beyond Counting. Intelligent Production Protection.',
  madeInIndiaTag: 'Made-in-India Industrial MRP, Batch Printing & Production Automation Solutions',
  website: 'risingjet.in',
  address: '285, Tazia Chowk, Ward No. 01, Araria Basti, Araria, Bihar – 854311, India',
  manufacturingAddress: '285, Tazia Chowk, Ward No. 01, Araria Basti, Araria, Bihar – 854311, India',
  corporateAddress: '#307 Tower 8, 3rd Floor The Serenas, Signature Global Infinity Gurugram, Haryana 122102',
  departments: [
    {
      role: 'Sales & Business Enquiries',
      phone: '+91 98918 60579',
      secondaryPhone: '+91 70098 07006',
      displayPhone: '+91 70098 07006, +91 98918 60579',
      whatsapp: '919891860579',
      email: 'Sales@risingjet.in',
      scope: [
        'New machine enquiries',
        'Product quotations',
        'Industrial automation projects',
        'Customized solutions',
        'Dealer & distributor enquiries',
        'OEM partnerships',
        'Business collaborations'
      ]
    },
    {
      role: 'R&D & Technical Solutions',
      phone: '+91 70098 07006',
      displayPhone: '+91 70098 07006',
      whatsapp: '917009807006',
      email: 'operations@risingjet.in',
      scope: [
        'New product development',
        'Customized machine development',
        'AI camera-based solutions',
        'MRP controller technology',
        'Printer integration',
        'Production-line automation',
        'Technical feasibility & collaboration'
      ]
    },
    {
      role: 'Operations & Customer Support',
      phone: '+91 70098 07006',
      secondaryPhone: '+91 98918 60579',
      displayPhone: '+91 70098 07006 / +91 98918 60579',
      whatsapp: '917009807006',
      email: 'risingjet@risingjet.in',
      scope: [
        'Installation & commissioning',
        'Project coordination',
        'Existing system support',
        'Service requirements',
        'Spare parts supply',
        'Maintenance & troubleshooting',
        'Production-line assistance'
      ]
    }
  ],
  emails: ['Sales@risingjet.in', 'operations@risingjet.in', 'risingjet@risingjet.in'],
  pillars: [
    { title: 'Print', desc: 'Precise high-speed batch, MRP, expiry, and QR coding on individual bags.', icon: 'Printer' },
    { title: 'Verify', desc: 'Real-time optical print verification ensuring required data is legible.', icon: 'CheckCircle2' },
    { title: 'Count', desc: 'AI vision-based classification counting printed vs non-printed items.', icon: 'Calculator' },
    { title: 'Protect', desc: 'Sub-second belt trip stops the line if printing fails, preventing waste.', icon: 'ShieldAlert' }
  ]
};

export const CORE_CONTROLLER_FEATURES = [
  'MRP & batch printing control',
  'Individual bag/product detection',
  'Adjacent/joint bag printing',
  'Print triggering with precise encoder synchronization',
  'Non-print detection & instant feedback',
  'Print-head failure continuous monitoring',
  'Ink-related failure monitoring & low-level alerts',
  'Sensor failure monitoring',
  'Industrial audible & visual alarm generation',
  'Belt trip/stop relay integration',
  'Production-line PLC & SCADA integration'
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'mrp-batch-printing',
    number: '01',
    title: 'Industrial MRP & Batch Printing',
    category: 'printing',
    iconName: 'Printer',
    shortDesc: 'High-speed industrial variable data printing for MRP, batch codes, manufacturing/expiry dates, barcodes and QR codes.',
    fullDesc: 'We provide industrial printing solutions engineered for continuous production and packaging lines. Our systems handle high throughput without sacrificing text crispness or barcode scanability.',
    features: [
      'MRP & Batch numbers',
      'Manufacturing & Expiry dates',
      'Lot numbers & Product codes',
      'Serial numbers & Linear Barcodes',
      '2D DataMatrix & QR codes',
      'Logos & variable production data'
    ],
    applications: ['High-speed bagging lines', 'Bottling & Cartoning', 'Industrial packaging']
  },
  {
    id: 'bag-printing-coding',
    number: '02',
    title: 'Bag Printing & Coding',
    category: 'printing',
    iconName: 'Package',
    shortDesc: 'Specialized heavy-duty coding solutions for cement, fertilizer, chemical, and woven polymer industrial bags.',
    fullDesc: 'Our systems are custom-configured around bag dimensions, texture, woven polypropylene surfaces, conveyor speed, print height, and required contrast inks.',
    features: [
      'Engineered for dusty and harsh industrial bag environments',
      'Configured for specific bag size and bag material',
      'High-speed conveyor tracking with rotary encoders',
      'Multi-printhead synchronization for wide print areas',
      'Fast-drying pigmented industrial inks'
    ],
    applications: ['Cement bags', 'Fertilizer bags', 'Chemical sacks', 'Animal feed packaging']
  },
  {
    id: 'adjacent-joint-bag-printing',
    number: '03',
    title: 'Adjacent / Joint Bag Printing',
    category: 'printing',
    iconName: 'Layers',
    shortDesc: 'Print every individual bag accurately even when bags run touching or adjacent in high-speed bagging applications.',
    fullDesc: "Risingjet's proprietary controller architecture detects individual bag separation and handles controlled print triggering even when bags overlap, touch, or run tightly spaced without gap delays.",
    features: [
      'Individual bag detection algorithms',
      'Adjacent/joint bag handling logic',
      'Controlled print triggering timing',
      'Elimination of missed-print situations on back-to-back bags',
      'Automated print monitoring',
      'Full production-line synchronization'
    ],
    applications: ['Rotary cement packers', 'High-speed fertilizer carousel packers']
  },
  {
    id: 'mrp-compliance-controller',
    number: '04',
    title: 'Integrated MRP Compliance Protection Controller',
    category: 'automation',
    iconName: 'ShieldCheck',
    shortDesc: 'One controller bringing Detection + Printing + Verification + Alarm + Belt Trip into a unified platform.',
    fullDesc: 'Unlike systems requiring 4 or 5 separate disconnected hardware boxes, our single controller monitors controller health, print head status, ink system, sensor loops, and print triggers. If non-printing occurs, it immediately sounds alarms and trips the conveyor belt.',
    features: [
      'Consolidates 5 production-critical functions into 1 unit',
      'Monitors controller, print head, ink, sensor & comms failures',
      'Instant belt trip relay prevents unprinted product release',
      'High-decibel alarm & visual tower beacon control',
      'Reduces multi-vendor hardware complexity and wiring clutter'
    ],
    applications: ['Statutory MRP compliance', 'Zero-defect dispatch lines', 'Legal metrology compliance']
  },
  {
    id: 'ai-bag-counting',
    number: '05',
    title: 'AI Camera-Based Bag Counting',
    category: 'vision',
    iconName: 'Eye',
    shortDesc: 'Intelligent camera-based detection that distinguishes between Printed Bags and Non-Printed Bags.',
    fullDesc: "Traditional counters simply count bags as shadows pass a sensor. RisingJet's AI camera vision system combines machine vision and neural inference to both count and classify whether the bag possesses the mandatory print markings.",
    features: [
      'Distinguishes Printed vs. Non-Printed bags in real time',
      'High-speed optical inference up to 200+ bags/min',
      'Eliminates double-counting caused by bag folds or shadows',
      'Total bags, printed bags, and defect telemetry',
      'Generates automated shift and batch audit logs'
    ],
    applications: ['Cement dispatch', 'Fertilizer distribution', 'Grain & seed packaging']
  },
  {
    id: 'ai-print-verification',
    number: '06',
    title: 'AI Print Verification',
    category: 'vision',
    iconName: 'ScanLine',
    shortDesc: 'Machine vision monitoring that verifies print presence, completeness, legibility, and detects abnormalities.',
    fullDesc: 'Our vision systems inspect printed markings on every bag, alerting production operators to faint prints, ink starvation streaks, missing dates, or incorrect batch placement before products reach dispatch.',
    features: [
      'Printed bag detection & classification',
      'Non-printed bag instant alert triggering',
      'Missing-print alerts and alarms',
      'Continuous printing quality monitoring',
      'Printing abnormality & ink streak detection',
      'Direct relay to belt-trip safety circuit'
    ],
    applications: ['High-speed packaging lines', 'Automated palletizers', 'Quality control audit stations']
  },
  {
    id: 'centralized-mrp-management',
    number: '07',
    title: 'Centralized MRP Management System',
    category: 'automation',
    iconName: 'Network',
    shortDesc: 'Centralized control of MRP, batch, and variable coding across multiple printers and plant lines.',
    fullDesc: 'Manage coding messages for dozens of printers across different plant sheds from a single secure interface. Prevent operator input errors, coordinate shift changes, and enforce corporate compliance.',
    features: [
      'Centralized message creation and validation',
      'Multi-printer remote dispatch & synchronization',
      'Product-wise coding recipe templates',
      'Elimination of manual keyboard entry errors on shop floor',
      'Role-based user access control with audit trails',
      'ERP / MES / SCADA communication integration'
    ],
    applications: ['Multi-line cement plants', 'Chemical manufacturing complexes', 'FMCG packaging plants']
  },
  {
    id: 'print-count-integrated',
    number: '08',
    title: 'Print & Count Integrated Systems',
    category: 'automation',
    iconName: 'Cpu',
    shortDesc: 'Combining printing and counting into a closed-loop automated sequence: Detect → Count → Print → Verify → Data.',
    fullDesc: 'RisingJet integrates bag detection, counting, print triggering, optical verification, and data logging into a synchronized unit that maximizes line transparency and eliminates human tracking error.',
    features: [
      'Closed-loop sequence from entry sensor to exit verification',
      'Real-time discrepancy detection between count and print',
      'Eliminates manual tally sheets and operator intervention',
      'Live dashboard output for plant managers and supervisors',
      'Direct output to truck-loading automation systems'
    ],
    applications: ['Truck loading conveyors', 'Wagon loading spouts', 'Automated warehouse staging']
  },
  {
    id: 'automated-bag-by-bag-printing',
    number: '09',
    title: 'Automated Bag-by-Bag Printing',
    category: 'printing',
    iconName: 'Sliders',
    shortDesc: 'Customized solutions for sequential, batch-wise, or individual bag detection and triggered coding.',
    fullDesc: 'Each bag or container is individually tracked via high-resolution optical and encoder sensors. The printing head fires at the precise millimeter target regardless of conveyor acceleration or deceleration.',
    features: [
      'Individual bag identification and positioning',
      'Sequential serialized bag numbering',
      'Dynamic speed tracking via quadrature encoders',
      'Product-specific MRP parameters',
      'Complete production traceability'
    ],
    applications: ['Variable speed conveyors', 'Gravity slide chutes', 'Inspection reject conveyors']
  },
  {
    id: 'production-line-automation',
    number: '10',
    title: 'Production-Line Automation',
    category: 'automation',
    iconName: 'Cog',
    shortDesc: 'Turnkey engineering integration of sensors, industrial cameras, PLCs, encoders, and conveyors.',
    fullDesc: 'We link your existing machinery and our intelligent controllers into a coherent, high-reliability automation ecosystem. From mechanical mounting to electrical panel wiring, we provide end-to-end integration.',
    features: [
      'Industrial sensor arrays (photoelectric, laser, proximity)',
      'High-resolution industrial machine vision cameras',
      'PLC system programming & relay interlocking',
      'Encoder synchronization for flawless print placement',
      'Conveyor drive control and emergency stop interfaces',
      'SCADA and factory dashboard connectivity'
    ],
    applications: ['End-of-line packaging', 'Bag sorting systems', 'Palletizing lines']
  },
  {
    id: 'printer-integration-retrofit',
    number: '11',
    title: 'Printer Integration & Retrofit',
    category: 'automation',
    iconName: 'RefreshCw',
    shortDesc: "Upgrade your existing production lines and printers without expensive complete line replacements.",
    fullDesc: 'Already have bagging machines, conveyors, or older printers? You do not need to replace your entire infrastructure. RisingJet retrofits AI vision, failure monitoring, and belt-trip controllers directly onto your existing hardware.',
    features: [
      'Compatible with existing bagging machines and conveyors',
      'Retrofits AI camera vision to existing print stations',
      'Adds belt-trip and alarm relays to standard line drives',
      'Minimizes capital expenditure while modernizing lines',
      'Zero unnecessary disruption to plant layouts'
    ],
    applications: ['Legacy packaging lines', 'Existing CIJ / TIJ printer stations', 'Bag carousel upgrades']
  },
  {
    id: 'indian-spares-support',
    number: '12',
    title: 'Indian Spare Parts & Service Support',
    category: 'support',
    iconName: 'Wrench',
    shortDesc: 'Local manufacturing of critical spares to eliminate lengthy overseas waiting periods and reduce operating costs.',
    fullDesc: "We manufacture and stock critical machine assemblies, controller boards, sensor brackets, and replacement parts in India. Say goodbye to 6-8 week import lead times from China or Europe.",
    features: [
      'Reduced import dependency and customs delays',
      'Same-day or next-day spare dispatch across India',
      'Lower total cost of ownership (TCO) compared to imported parts',
      'Direct on-site engineer deployment from regional centers',
      'Long-term equipment life cycle guarantees'
    ],
    applications: ['Continuous operation plants', '24/7 manufacturing shifts', 'Preventative maintenance contracts']
  },
  {
    id: 'open-platform-printing',
    number: '13',
    title: 'Open-Platform Printing Solutions',
    category: 'printing',
    iconName: 'Unlock',
    shortDesc: 'Freedom from proprietary vendor lock-in. Use technically compatible third-party inks and consumables.',
    fullDesc: 'RisingJet believes your machine is your property. Our controllers and printing heads are engineered with open architecture, empowering customers to evaluate suitable inks based on cost, quality, and local availability.',
    features: [
      'No proprietary cartridge RFID lockout chips',
      'Customer freedom to evaluate ink cost, quality & availability',
      'Significant reduction in recurring consumable overheads',
      'RisingJet technical evaluation for chemistry compatibility',
      'Flexibility to source inks locally across India'
    ],
    applications: ['High-volume ink consumption plants', 'Cost-sensitive packaging operations']
  },
  {
    id: 'customized-industrial-automation',
    number: '14',
    title: 'Customized Industrial Automation',
    category: 'automation',
    iconName: 'Boxes',
    shortDesc: 'Tailored automation solutions designed around your unique plant layout, conveyor speeds, and packaging formats.',
    fullDesc: 'When standard off-the-shelf equipment fails to meet your specific factory constraints, RisingJet engineers a dedicated solution following our proven 8-step industrial process.',
    features: [
      'Step 1: Application Study & Site Assessment',
      'Step 2: Technical Design & Mechanical Drawings',
      'Step 3: Prototype & Controller Development',
      'Step 4: System Integration & Electrical Panel Build',
      'Step 5: Plant Installation & Rigging',
      'Step 6: On-site Commissioning & Calibration',
      'Step 7: Operator & Maintenance Training',
      'Step 8: Dedicated Long-Term Technical Support'
    ],
    applications: ['Bespoke packing plants', 'Non-standard bag geometries', 'Harsh chemical environments']
  }
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'cement',
    name: 'Cement & Building Materials',
    subtitle: 'High-speed rotary packaging, heavy dust resilience & legal metrology',
    badge: 'High Speed & Dusty',
    iconName: 'Building2',
    description: 'Cement bagging requires extreme durability against abrasive dust and high conveyor speeds. RisingJet ensures every HDPE/paper bag receives tamper-proof MRP, batch, and BIS markings with zero-miss belt trip protection.',
    useCases: [
      'Rotary packer bag-by-bag printing',
      'AI camera counting on truck loading belts',
      'Non-printed bag detection before truck loading',
      'Sub-second belt trip preventing unprinted dispatch'
    ]
  },
  {
    id: 'fertilizer',
    name: 'Fertilizer Manufacturing',
    subtitle: 'Strict government subsidy traceability & high-speed packaging lines',
    badge: 'Traceability & Subsidy',
    iconName: 'Sprout',
    description: 'Fertilizer production demands strict compliance with government batch regulations and DBT subsidy tracking. Our systems deliver high-contrast coding on woven sacks with automated shift counting.',
    useCases: [
      'Sequential batch and subsidy QR coding',
      'AI vision distinction of printed vs blank sacks',
      'Centralized MRP updating across packaging sheds',
      'Discrepancy alerts between packer count and printer count'
    ]
  },
  {
    id: 'chemicals',
    name: 'Chemicals & Minerals',
    subtitle: 'Hazardous material coding, solvent resistance & batch audits',
    badge: 'Harsh Environment',
    iconName: 'FlaskConical',
    description: 'Chemical sacks require indelible, chemical-resistant batch codes and hazard identifiers. RisingJet provides open-platform solvent ink configurations and integrated failure monitoring.',
    useCases: [
      'Chemical-resistant indelible batch printing',
      'Failure alarm on ink starvation or printhead clog',
      'Integration with plant safety interlocks',
      'Adjacent bag separation tracking'
    ]
  },
  {
    id: 'food-fmcg',
    name: 'Food & FMCG',
    subtitle: 'FSSAI compliance, variable dates, clean-line automation',
    badge: 'Regulatory Compliance',
    iconName: 'ShoppingBag',
    description: 'For flour, sugar, pulses, and grain packaging, date/MRP legibility is legally mandatory. Our optical verification system ensures no illegible or missing print ever reaches retailers.',
    useCases: [
      'FSSAI batch, MRP, mfg/exp date coding',
      'Fast product changeover via centralized recipes',
      'AI vision print legibility audit',
      'Automated batch report generation'
    ]
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Agro Products',
    subtitle: 'Seed sacks, grain storage bags & seasonal packaging runs',
    badge: 'High Volume',
    iconName: 'Wheat',
    description: 'Agricultural bagging requires rugged, reliable machines that can run non-stop during harvest peaks without expensive proprietary consumable lock-ins.',
    useCases: [
      'Certified seed lot and germination date coding',
      'High-speed bag counting during dispatch',
      'Low cost-per-print using compatible third-party inks',
      'Easy operator handling in regional languages'
    ]
  },
  {
    id: 'packaging-general',
    name: 'Packaging & General Manufacturing',
    subtitle: 'Corrugated cartons, industrial containers & custom automation',
    badge: 'Custom Integration',
    iconName: 'Boxes',
    description: 'From corrugated boxes to bulk containers, we integrate printers, vision cameras, and conveyors to provide total quality assurance across production lines.',
    useCases: [
      'Secondary packaging carton coding',
      'Conveyor synchronization via quadrature encoders',
      'Barcode and QR code readability verification',
      'Retrofitting modern controllers to existing lines'
    ]
  }
];

export const COMPARISON_DATA = [
  {
    metric: 'Missed-Print Detection',
    conventional: 'Manual spot check by operator; non-printed bags travel far down the line before discovery',
    risingjet: 'Instant optical & controller verification; trips the belt within milliseconds',
    benefit: 'Eliminates product recall and compliance penalties'
  },
  {
    metric: 'Action on Printhead / Ink Failure',
    conventional: 'Line continues running blindly; dozens of blank bags produced before manual stop',
    risingjet: 'Integrated controller triggers audio-visual alarm & immediately halts conveyor belt',
    benefit: 'Zero blank bags dispatched to customers'
  },
  {
    metric: 'Bag Counting Capability',
    conventional: 'Basic photo-eye counter: only counts shadows, cannot tell if bag is printed or blank',
    risingjet: 'AI Vision camera: counts total bags AND classifies Printed vs. Non-Printed bags',
    benefit: 'Full visibility into printing yield and line performance'
  },
  {
    metric: 'Consumables & Inks',
    conventional: 'Strict vendor lock-in with proprietary RFID chipped ink cartridges at inflated prices',
    risingjet: 'Open-by-design architecture: evaluate and use compatible third-party inks freely',
    benefit: 'Up to 40-60% recurring operational cost savings'
  },
  {
    metric: 'Spare Parts & Lead Times',
    conventional: 'Overseas imports (China/Europe) with 4-8 week lead times and high downtime risks',
    risingjet: 'Made-in-India critical spares manufactured and stocked locally for rapid dispatch',
    benefit: 'Minimizes costly plant downtime'
  },
  {
    metric: 'Adjacent / Touching Bags',
    conventional: 'Fails to trigger or misprints when bags travel without adequate gap',
    risingjet: 'Proprietary adjacent bag tracking triggers print accurately on consecutive bags',
    benefit: 'Maintains 100% coding compliance at peak line speed'
  },
  {
    metric: 'Centralized Line Management',
    conventional: 'Operators manually type MRP and dates on every individual printer keyboard',
    risingjet: 'Centralized network console sends verified batch recipes across all plant lines',
    benefit: 'Eliminates manual typography and date mistakes'
  }
];

export const COMPANY_PHILOSOPHY = {
  pillars: [
    { label: 'Indian Technology', desc: 'Proprietary controllers and AI algorithms engineered specifically for Indian factory conditions.' },
    { label: 'Indian Manufacturing', desc: 'Core electronic assemblies, brackets, and machine frameworks manufactured in India.' },
    { label: 'Indian Spares', desc: 'Fast, dependable local parts availability without overseas shipping delays or customs hassles.' },
    { label: 'Indian Technical Support', desc: 'Experienced automation engineers who understand your ground realities and language.' }
  ],
  values: [
    { title: 'Innovation', desc: 'Continuously developing technology around real-world industrial shop floor problems.' },
    { title: 'Reliability', desc: 'Industrial equipment engineered to operate reliably in hot, dusty, and vibrating environments.' },
    { title: 'Customer Freedom', desc: 'Technology that gives you choices — never locking you into expensive proprietary consumables.' },
    { title: 'Make in India', desc: 'Demonstrating that Indian engineering can match and exceed international industrial standards.' },
    { title: 'Practical Engineering', desc: 'Customized solutions built for real line speeds, messy bags, and varying power conditions.' },
    { title: 'Long-Term Partnership', desc: 'Remaining your technical and service partner throughout the multi-year life of your equipment.' }
  ]
};
