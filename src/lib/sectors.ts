export type SectorDetail = {
  slug: string;
  title: string;
  heroTitle: string;
  intro: string;
  offerings: { title: string; body: string }[];
  whyTitle: string;
  why: { title: string; body: string }[];
  ctaTitle: string;
  ctaBody: string;
};

export const sectorDetails: SectorDetail[] = [
  {
    slug: "construction",
    title: "Construction",
    heroTitle:
      "Our team specializes in providing customized engineering solutions to meet the unique needs of the construction industry",
    intro:
      "Our engineering team specializes in designing and implementing solar, electrical, HVAC, plumbing, and fire protection systems. We understand the importance of creating comfortable and safe environments for tenants and visitors.",
    offerings: [
      {
        title: "HVAC Systems Design and Installation",
        body: "Extensive experience designing, installing, and maintaining HVAC systems for commercial and residential properties — code-compliant, energy-efficient, and optimized for air quality.",
      },
      {
        title: "Plumbing Systems Design and Installation",
        body: "Plumbing systems for commercial and residential properties, including water conservation, contamination prevention, and full compliance with building codes.",
      },
      {
        title: "Fire Protection Systems Design and Installation",
        body: "Fire protection systems designed and installed to the latest codes, delivering safe and reliable protection for every asset class.",
      },
    ],
    whyTitle: "Why Choose Our Engineering Services?",
    why: [
      {
        title: "Experience in Property Development",
        body: "Deep experience designing and implementing systems for commercial and residential properties, with a clear grasp of industry regulations and site realities.",
      },
      {
        title: "Customized Solutions",
        body: "Solutions tailored to each project — energy-efficient, reliable, and cost-effective — developed in close partnership with the client team.",
      },
      {
        title: "Code Compliance",
        body: "All systems designed and delivered to meet or exceed the latest building codes and regulations.",
      },
      {
        title: "Quality Assurance",
        body: "QA and testing services so every system meets the highest standards of quality and safety before handover.",
      },
    ],
    ctaTitle:
      "Looking for customized engineering solutions for your property development project?",
    ctaBody:
      "We'll be happy to discuss your requirements and provide a solution that meets your needs.",
  },
  {
    slug: "banking",
    title: "Banking",
    heroTitle:
      "Our team specializes in providing innovative engineering solutions to meet the unique needs of banking industry projects",
    intro:
      "We design and implement reliable, efficient solar, electrical and mechanical systems for banking projects — prioritising uptime, security and occupant comfort.",
    offerings: [
      {
        title: "HVAC System Design and Installation",
        body: "HVAC systems tuned for optimal performance, reliability and safety — comfortable environments for staff and customers.",
      },
      {
        title: "Plumbing and Drainage Systems",
        body: "Plumbing and drainage designed for optimal flow, leak resistance and a clean, safe environment.",
      },
      {
        title: "Fire Protection Systems",
        body: "Fire protection tailored to each banking facility, improving safety and reducing risk.",
      },
    ],
    whyTitle: "Why Choose Our Engineering Services?",
    why: [
      {
        title: "Experience in Banking",
        body: "Proven delivery of mechanical and electrical systems for banking projects, with an understanding of industry constraints and regulations.",
      },
      {
        title: "Customized Solutions",
        body: "Project-specific solutions developed with the client — efficient, reliable and cost-effective.",
      },
      {
        title: "Industry Standards",
        body: "Full compliance with the latest industry standards and regulations.",
      },
      {
        title: "Quality Assurance",
        body: "Testing and QA so systems meet the highest standards of quality and safety.",
      },
    ],
    ctaTitle:
      "Looking for customized engineering solutions for your banking project?",
    ctaBody:
      "We'll be happy to discuss your requirements and provide a solution that meets your needs.",
  },
  {
    slug: "energy",
    title: "Energy",
    heroTitle:
      "Our team specializes in providing innovative engineering solutions to meet the unique needs of energy industry projects",
    intro:
      "From solar EPC to electrical and piping packages, we design and deliver systems that support reliable, efficient energy operations.",
    offerings: [
      {
        title: "Solar & Power Systems",
        body: "Design, installation and commissioning of solar PV and supporting electrical infrastructure for energy sites.",
      },
      {
        title: "Cooling System Design and Installation",
        body: "Cooling systems that prevent overheating, optimise airflow and improve operational efficiency.",
      },
      {
        title: "Pumping and Piping Systems",
        body: "Pumping and piping designed for safe fluid distribution, reduced leak risk and better energy efficiency.",
      },
    ],
    whyTitle: "Why Choose Our Engineering Services?",
    why: [
      {
        title: "Experience in Energy",
        body: "Experience delivering mechanical and electrical systems for energy projects under demanding operational conditions.",
      },
      {
        title: "Customized Solutions",
        body: "Solutions matched to each site’s process, safety and efficiency requirements.",
      },
      {
        title: "Standards & Regulations",
        body: "Compliance with the latest industry standards and regulations throughout design and delivery.",
      },
      {
        title: "Quality Assurance",
        body: "QA and testing to the highest standards of quality and safety.",
      },
    ],
    ctaTitle:
      "Looking for customized engineering solutions for your energy project?",
    ctaBody:
      "We'll be happy to discuss your requirements and provide a solution that meets your needs.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    heroTitle:
      "Reliable engineering systems that support critical healthcare environments",
    intro:
      "Hospitals and clinics depend on uninterrupted power, clean environments and safe fire protection. We deliver solar, electrical and piping systems built for clinical reliability.",
    offerings: [
      {
        title: "Critical Power & Electrical",
        body: "Backup power, distribution and electrical systems designed for clinical continuity and safety.",
      },
      {
        title: "HVAC for Healthcare",
        body: "Environmental control systems that support infection control, comfort and regulatory requirements.",
      },
      {
        title: "Fire Protection & Piping",
        body: "Fire protection and specialised piping packages for healthcare facilities.",
      },
    ],
    whyTitle: "Why Choose Maylight for Healthcare?",
    why: [
      {
        title: "Healthcare Experience",
        body: "Understanding of clinical operational needs and the standards that protect patients and staff.",
      },
      {
        title: "Customized Solutions",
        body: "Systems sized and configured for each facility’s acuity and layout.",
      },
      {
        title: "Compliance",
        body: "Design and installation aligned with applicable codes and healthcare guidelines.",
      },
      {
        title: "Quality Assurance",
        body: "Testing and commissioning focused on reliability at handover.",
      },
    ],
    ctaTitle: "Planning a healthcare facility project?",
    ctaBody:
      "Talk to us about power, solar, HVAC and fire protection packages tailored to your facility.",
  },
  {
    slug: "information-technology",
    title: "Information Technology",
    heroTitle:
      "Engineering infrastructure that keeps digital operations running",
    intro:
      "Data centres and IT facilities need precise power, cooling support and resilient electrical design. We deliver systems that protect uptime.",
    offerings: [
      {
        title: "Power Distribution & Backup",
        body: "Robust electrical distribution, UPS integration and generator support for critical IT loads.",
      },
      {
        title: "Cooling Support Systems",
        body: "Piping and mechanical support for efficient, reliable cooling environments.",
      },
      {
        title: "Solar for IT Campuses",
        body: "Solar solutions that offset energy cost for tech campuses and office estates.",
      },
    ],
    whyTitle: "Why Choose Maylight for IT?",
    why: [
      {
        title: "Uptime Focus",
        body: "Design decisions prioritise availability and maintainability.",
      },
      {
        title: "Customized Solutions",
        body: "Packages matched to load profiles and growth plans.",
      },
      {
        title: "Standards",
        body: "Alignment with relevant electrical and facility standards.",
      },
      {
        title: "Quality Assurance",
        body: "Commissioning and testing before critical loads go live.",
      },
    ],
    ctaTitle: "Building or upgrading an IT facility?",
    ctaBody:
      "We'll help you specify and deliver the electrical, solar and support systems you need.",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    heroTitle:
      "Industrial-grade solar, electrical and piping for manufacturing plants",
    intro:
      "Manufacturing environments demand robust power, process piping and energy efficiency. We design and install systems that keep production moving.",
    offerings: [
      {
        title: "Industrial Electrical Systems",
        body: "Power distribution, controls support and industrial electrical installations.",
      },
      {
        title: "Process & Utility Piping",
        body: "Piping packages for process fluids, utilities and fire protection.",
      },
      {
        title: "Solar for Industry",
        body: "Rooftop and ground-mount solar to reduce operating costs on industrial sites.",
      },
    ],
    whyTitle: "Why Choose Maylight for Manufacturing?",
    why: [
      {
        title: "Industrial Experience",
        body: "Familiarity with plant constraints, shutdown windows and safety culture.",
      },
      {
        title: "Customized Solutions",
        body: "Systems engineered around process requirements and expansion plans.",
      },
      {
        title: "Compliance",
        body: "Delivery against applicable industrial codes and standards.",
      },
      {
        title: "Quality Assurance",
        body: "Inspection and testing integrated into the handover process.",
      },
    ],
    ctaTitle: "Upgrading or building a manufacturing facility?",
    ctaBody:
      "Let's discuss power, solar and piping packages that fit your production goals.",
  },
  {
    slug: "oil-and-gas",
    title: "Oil & Gas",
    heroTitle:
      "Engineering support systems for oil and gas facilities",
    intro:
      "We provide electrical, piping and supporting systems for oil and gas environments where reliability and safety are non-negotiable.",
    offerings: [
      {
        title: "Electrical & Power Systems",
        body: "Electrical infrastructure designed for harsh operating conditions and continuous duty.",
      },
      {
        title: "Piping Packages",
        body: "Process and utility piping installed to stringent quality and safety requirements.",
      },
      {
        title: "Support Systems",
        body: "Ancillary mechanical and electrical systems that keep facilities operational.",
      },
    ],
    whyTitle: "Why Choose Maylight for Oil & Gas?",
    why: [
      {
        title: "Sector Experience",
        body: "Understanding of upstream and midstream operational demands.",
      },
      {
        title: "Customized Solutions",
        body: "Packages aligned to site standards and client specifications.",
      },
      {
        title: "Safety & Compliance",
        body: "Work executed with strong HSE discipline and regulatory awareness.",
      },
      {
        title: "Quality Assurance",
        body: "Documentation and testing to support client QA processes.",
      },
    ],
    ctaTitle: "Need engineering support on an oil & gas project?",
    ctaBody: "Contact us to discuss scope, standards and delivery approach.",
  },
  {
    slug: "retail",
    title: "Retail",
    heroTitle:
      "Engineering systems that keep retail spaces efficient and welcoming",
    intro:
      "From power and lighting to solar and fire protection, we help retail and mixed-use projects operate efficiently and safely.",
    offerings: [
      {
        title: "Electrical & Lighting",
        body: "Power distribution and lighting systems suited to retail environments.",
      },
      {
        title: "Solar for Retail",
        body: "Solar solutions that reduce energy cost across stores and malls.",
      },
      {
        title: "Fire Protection & Piping",
        body: "Fire protection and plumbing packages for retail and mixed-use buildings.",
      },
    ],
    whyTitle: "Why Choose Maylight for Retail?",
    why: [
      {
        title: "Retail Experience",
        body: "Delivery experience across commercial and retail developments.",
      },
      {
        title: "Customized Solutions",
        body: "Systems sized for trading hours, fit-out cycles and brand standards.",
      },
      {
        title: "Compliance",
        body: "Code-compliant design and installation.",
      },
      {
        title: "Quality Assurance",
        body: "Testing before handover so stores open on schedule.",
      },
    ],
    ctaTitle: "Planning a retail or mixed-use project?",
    ctaBody: "We'll help you specify efficient, reliable building systems.",
  },
  {
    slug: "transportation",
    title: "Transportation",
    heroTitle:
      "Infrastructure systems for transport hubs and corridors",
    intro:
      "Transport facilities need dependable power and support systems. We deliver electrical, solar and piping packages built for public infrastructure.",
    offerings: [
      {
        title: "Power Infrastructure",
        body: "Electrical systems for hubs, depots and supporting facilities.",
      },
      {
        title: "Solar Integration",
        body: "Solar solutions that offset energy use across transport estates.",
      },
      {
        title: "Support Piping Systems",
        body: "Piping and fire protection for stations and related buildings.",
      },
    ],
    whyTitle: "Why Choose Maylight for Transportation?",
    why: [
      {
        title: "Infrastructure Focus",
        body: "Delivery mindset suited to public and large-scale private infrastructure.",
      },
      {
        title: "Customized Solutions",
        body: "Systems designed around operational schedules and safety requirements.",
      },
      {
        title: "Compliance",
        body: "Alignment with applicable codes and client specifications.",
      },
      {
        title: "Quality Assurance",
        body: "Structured testing and documentation at handover.",
      },
    ],
    ctaTitle: "Working on a transportation infrastructure project?",
    ctaBody: "Get in touch to discuss scope and how we can support delivery.",
  },
];

export function getSector(slug: string) {
  return sectorDetails.find((s) => s.slug === slug);
}
