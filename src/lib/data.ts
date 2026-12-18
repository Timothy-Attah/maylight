export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  stickyIntro: string;
  stickyCard: string;
  icon: "solar" | "electrical" | "piping";
  image: string;
  categories: {
    title: string;
    items: string[];
  }[];
};

export type Project = {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  slug: string;
};

export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export type Sector = {
  slug: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "solar",
    title: "Solar Energy Solutions",
    shortTitle: "Solar",
    tagline: "Engineering your success, one solar solution at a time.",
    description:
      "Design, supply and installation of high-performance solar PV systems for commercial, industrial and utility-scale projects.",
    longDescription:
      "At Maylight we deliver end-to-end solar solutions — from feasibility studies and system design through installation, commissioning and long-term operations & maintenance. Our teams specialise in rooftop, ground-mount and hybrid systems that maximise energy yield and reduce operational costs for our clients.",
    stickyIntro:
      "Our Solar Engineering Services help clients cut energy costs and carbon footprint through high-performance PV systems across commercial, industrial and utility projects in Nigeria.",
    stickyCard:
      "As a rule of thumb, we approach each project ensuring that environmental conditions, yield targets and grid requirements are fully considered — from design through commissioning and long-term O&M.",
    icon: "solar",
    image: "/images/service-solar.jpg",
    categories: [
      {
        title: "System Types",
        items: [
          "Commercial & industrial rooftop PV",
          "Ground-mount solar farms",
          "Hybrid solar + battery storage",
          "Off-grid and mini-grid systems",
          "Solar carports & canopies",
        ],
      },
      {
        title: "Engineering Scope",
        items: [
          "Feasibility & yield studies",
          "Detailed design & engineering",
          "Procurement & logistics",
          "Installation & commissioning",
          "Performance monitoring & O&M",
        ],
      },
      {
        title: "Applications",
        items: [
          "Factories & warehouses",
          "Office & commercial buildings",
          "Hotels & hospitals",
          "Residential estates",
          "Agricultural & remote sites",
        ],
      },
    ],
  },
  {
    slug: "electrical",
    title: "Electrical Engineering",
    shortTitle: "Electrical",
    tagline: "Engineering your success, one electrical solution at a time.",
    description:
      "Reliable power distribution, lighting, automation and smart-building electrical systems designed for safety and efficiency.",
    longDescription:
      "Our Electrical engineering services are critical for buildings and infrastructure of all types and sizes, including residential, commercial and industrial. With the increasing emphasis on sustainability and energy efficiency, we design and implement systems that are environmentally responsible and cost-effective — whether for a new building or an upgrade of an existing one.",
    stickyIntro:
      "Our Electrical engineering services include all electrical systems and infrastructure required for the safe, efficient, and reliable operation of a building or infrastructure, such as lighting, power distribution, communications, and security systems, just to mention a few.",
    stickyCard:
      "Our electrical engineers work closely with architects, contractors, consultants, project managers and building owners to ensure that electrical systems are designed, installed, and maintained to the highest standards of safety, functionality, and energy efficiency.",
    icon: "electrical",
    image: "/images/service-electrical.jpg",
    categories: [
      {
        title: "Extra Low Voltage",
        items: [
          "Data & PABX Systems",
          "Building Management Systems",
          "Fire Alarm Systems",
          "Closed Circuit Television Systems",
          "Access Control Systems",
          "Burglar Alarm",
          "Public Address Systems",
          "DSTV / CATV Systems",
          "Video Door Entry Systems",
          "Conference Halls Systems",
          "Car Park Management Systems",
        ],
      },
      {
        title: "Power Services",
        items: [
          "Power transformers from 5MVA up to 800 MVA, 500KV",
          "Distribution transformers from 100KVA up to 5000KVA (5MVA)",
          "Mobile substations up to 60MVA, 230 KV",
          "Fixed substations from 10MVA up to 60MVA",
          "On load disconnectors with arching chambers up to 36KV, 600A",
          "Low Voltage switchgears",
          "Medium voltage switchgear up to 36KV",
          "Substation up to 1000KVA",
        ],
      },
      {
        title: "Medium Voltage",
        items: [
          "11KV and 33 KV Switchgear",
          "HT Generators and Synchronization",
        ],
      },
      {
        title: "Low Voltage",
        items: [
          "415V Generator, Generator Synchronization and AMF Systems",
          "Distribution Network – Panels and DBs",
          "Rising Mains",
          "Conduiting, Trunking and Wiring",
          "Lighting Installations",
          "Wiring Accessories",
          "Underfloor Power Distribution",
          "Power Poles Distribution Networks",
          "Earthing and Lightning Protection Systems",
          "UPS and AVR",
          "External Poles and Lighting Installations",
        ],
      },
    ],
  },
  {
    slug: "piping",
    title: "Piping & Mechanical Systems",
    shortTitle: "Piping",
    tagline: "Engineering your success, one piping solution at a time.",
    description:
      "Precision piping, plumbing, fire protection and process systems for commercial and industrial environments.",
    longDescription:
      "Our Piping engineers specialise in building and engineering services and work closely with architects, contractors and building owners to develop cost-effective and efficient solutions for a wide range of piping systems, including HVAC, fire protection, plumbing and industrial piping. We have vast experience in the planning, design, installation and maintenance of systems that transport fluids, gases and other materials within buildings.",
    stickyIntro:
      "At Maylight MEP we have vast experience when it comes to the planning, design, installation, and maintenance of piping systems that transport fluids, gases, and other materials within buildings.",
    stickyCard:
      "Our Piping engineers who specialize in building and engineering services work closely with architects, contractors, and building owners to develop cost-effective protection, plumbing, and industrial piping.",
    icon: "piping",
    image: "/images/service-piping.jpg",
    categories: [
      {
        title: "Plumbing",
        items: [
          "Cold and Hot Water supply",
          "Sanitary Wares, Kitchen Equipment and Accessories",
          "Soil and waste system",
          "Rainwater system",
          "Borehole and water treatment",
          "Sewage treatment",
          "Swimming pool and Jacuzzi",
          "Water Fountains",
        ],
      },
      {
        title: "Fire Protection",
        items: [
          "Sprinkler systems",
          "Hydrant & hose reel systems",
          "Fire pumps & tanks",
          "Gas suppression systems",
        ],
      },
      {
        title: "HVAC & Process",
        items: [
          "Chilled water & condenser water piping",
          "Steam & condensate systems",
          "Process piping for industrial plants",
          "Compressed air systems",
        ],
      },
    ],
  },
];

export const sectors: Sector[] = [
  {
    slug: "construction",
    title: "Construction",
    description:
      "MEP and solar packages for commercial and residential developments.",
  },
  {
    slug: "energy",
    title: "Energy",
    description:
      "Power generation, transmission support and renewable integration.",
  },
  {
    slug: "oil-and-gas",
    title: "Oil & Gas",
    description:
      "Electrical, instrumentation and support systems for upstream and midstream.",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description:
      "Industrial power, process piping and energy-efficiency upgrades.",
  },
  {
    slug: "banking",
    title: "Banking & Finance",
    description: "Critical power, data-centre readiness and building systems.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Reliable power, medical gas support and specialised electrical systems.",
  },
  {
    slug: "retail",
    title: "Retail",
    description:
      "Lighting, power and solar solutions for retail and mixed-use spaces.",
  },
  {
    slug: "transportation",
    title: "Transportation",
    description:
      "Infrastructure power and systems for transport hubs and corridors.",
  },
  {
    slug: "information-technology",
    title: "Information Technology",
    description: "Data centre power, cooling support and structured cabling.",
  },
];

export const projects: Project[] = [
  {
    id: "1",
    title:
      "Proposed 14 Floors Residential Development for Address Homes, Milverton, Ikoyi.",
    category: "Electrical & Piping",
    location: "Ikoyi, Lagos",
    year: "2024",
    slug: "address-homes-milverton-ikoyi",
  },
  {
    id: "2",
    title:
      "Proposed 10 Floors Residential Development at Probyn Ikoyi for Palton Morgan.",
    category: "Electrical & Piping",
    location: "Ikoyi, Lagos",
    year: "2024",
    slug: "probyn-ikoyi-palton-morgan",
  },
  {
    id: "3",
    title: "Proposed Construction of New R-Jolad Hospital",
    category: "Electrical & Piping",
    location: "Lagos",
    year: "2023",
    slug: "r-jolad-hospital",
  },
  {
    id: "4",
    title:
      "Development of Shopping Mall for Ebeano Supermarket at Lekki Phase 1",
    category: "Electrical",
    location: "Lekki, Lagos",
    year: "2023",
    slug: "ebeano-lekki",
  },
  {
    id: "5",
    title: "Office Development for SBA Group at Ikeja GRA",
    category: "Electrical & Piping",
    location: "Ikeja, Lagos",
    year: "2023",
    slug: "sba-group-ikeja",
  },
  {
    id: "6",
    title:
      "Proposed 19 Units Luxury Residential Development at Olawale Dawodu, Ikoyi",
    category: "Electrical & Piping",
    location: "Ikoyi, Lagos",
    year: "2024",
    slug: "olawale-dawodu-ikoyi",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title:
      "The Power of Sustainable Design: A Look Into Our Green Engineering Projects",
    excerpt:
      "How Maylight is integrating solar and energy-efficient systems into major developments.",
    date: "2025-03-12",
    category: "Industry Insights",
  },
  {
    id: "2",
    title: "The Future of Engineering: Predictions from Our Team",
    excerpt:
      "Our engineers share perspectives on where the industry is heading in Nigeria and beyond.",
    date: "2025-01-20",
    category: "Company News",
  },
  {
    id: "3",
    title: "The Power of Sustainable Design: A Look",
    excerpt:
      "Exploring the role of renewable energy in modern building services.",
    date: "2024-11-05",
    category: "Industry Insights",
  },
];

export const clients = [
  "First Synergi",
  "BUA Group",
  "NNPC",
  "Shoprite",
  "Providus Bank",
];

export const navLinks = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Solar", href: "/services/solar" },
      { label: "Electrical", href: "/services/electrical" },
      { label: "Piping", href: "/services/piping" },
    ],
  },
  {
    label: "Sectors",
    href: "/sectors",
    children: sectors.slice(0, 8).map((s) => ({
      label: s.title,
      href: `/sectors/${s.slug}`,
    })),
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Corporate Governance", href: "/corporate-governance" },
      { label: "Safety & Environment", href: "/safety" },
      { label: "CSR", href: "/csr" },
    ],
  },
  {
    label: "Resources",
    href: "/news",
    children: [
      { label: "News & Insights", href: "/news" },
      { label: "Careers", href: "/careers" },
      { label: "Company Profile", href: "/company-profile" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
