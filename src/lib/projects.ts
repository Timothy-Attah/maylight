export type ProjectDetail = {
  slug: string;
  title: string;
  category: string;
  client: string;
  country: string;
  location: string;
  address: string;
  startDate: string;
  completionDate: string;
  spaceUsage?: string;
  summary: string;
  servicesProvided: string;
  description: string;
  /** Used when no CMS gallery images */
  galleryCount: number;
  coverUrl?: string | null;
  galleryUrls?: string[];
  source?: "cms" | "static";
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: "address-homes-milverton-ikoyi",
    title:
      "Proposed 14 Floors Residential Development for Address Homes, Milverton, Ikoyi.",
    category: "Electrical & Piping",
    client: "Address Homes",
    country: "Nigeria",
    location: "Ikoyi, Lagos",
    address: "Milverton, Ikoyi, Lagos",
    startDate: "September 2021",
    completionDate: "Ongoing",
    summary: "Electrical, Plumbing & Fire-Fighting Installation",
    servicesProvided:
      "Electrical installation, water supply & drainage, firefighting system (sprinkler, hose reel, fire pump).",
    description:
      "A high-rise residential development in Ikoyi requiring coordinated electrical and piping packages across fourteen floors — designed for reliability, safety and long-term maintainability.",
    galleryCount: 5,
    source: "static",
  },
  {
    slug: "probyn-ikoyi-palton-morgan",
    title:
      "Proposed 10 Floors Residential Development at Probyn Ikoyi for Palton Morgan.",
    category: "Electrical & Piping",
    client: "Palton Morgan",
    country: "Nigeria",
    location: "Ikoyi, Lagos",
    address: "Probyn, Ikoyi, Lagos",
    startDate: "September 2021",
    completionDate: "Ongoing",
    summary: "Electrical, Plumbing & Fire-Fighting Installation",
    servicesProvided:
      "Full electrical fit-out, plumbing and fire protection systems for a 10-floor residential tower.",
    description:
      "Engineering delivery for a premium residential tower in Ikoyi, with integrated electrical distribution, water systems and fire protection.",
    galleryCount: 4,
    source: "static",
  },
  {
    slug: "r-jolad-hospital",
    title: "Proposed Construction of New R-Jolad Hospital",
    category: "Piping",
    client: "R-Jolad Hospitals Nig. Ltd.",
    country: "Nigeria",
    location: "Gbagada, Lagos",
    address: "Gbagada, Lagos",
    startDate: "May 2021",
    completionDate: "Ongoing",
    spaceUsage: "Area of Building: 83sqm · Area of Site: 103sqm",
    summary: "Plumbing & Fire-Fighting Installation",
    servicesProvided:
      "Mechanical Installation: Water Supply & Drainage System, Diesel storage, water storage, firefighting system (Sprinkler system, Hose Reel, fire pump).",
    description:
      "Critical plumbing and fire-fighting systems for a new hospital facility in Gbagada — delivered with healthcare reliability and safety standards in mind.",
    galleryCount: 6,
    source: "static",
  },
  {
    slug: "ebeano-lekki",
    title:
      "Development of Shopping Mall for Ebeano Supermarket at Lekki Phase 1",
    category: "Electrical",
    client: "Ebeano Supermarket",
    country: "Nigeria",
    location: "Lekki, Lagos",
    address: "Lekki Phase 1, Lagos",
    startDate: "2021",
    completionDate: "Completed",
    summary: "Electrical Installation",
    servicesProvided:
      "Power distribution, lighting and related electrical systems for a retail mall development.",
    description:
      "Electrical packages for a busy retail destination in Lekki — focused on safe distribution, efficient lighting and operational resilience.",
    galleryCount: 4,
    source: "static",
  },
  {
    slug: "sba-group-ikeja",
    title: "Office Development for SBA Group at Ikeja GRA",
    category: "Electrical & Piping",
    client: "SBA Group",
    country: "Nigeria",
    location: "Ikeja, Lagos",
    address: "Ikeja GRA, Lagos",
    startDate: "2021",
    completionDate: "Completed",
    summary: "Electrical & Mechanical Installation",
    servicesProvided:
      "Electrical and piping systems for a commercial office development.",
    description:
      "Integrated building services for a GRA office scheme — power, plumbing and fire protection coordinated for a professional workplace environment.",
    galleryCount: 4,
    source: "static",
  },
  {
    slug: "olawale-dawodu-ikoyi",
    title:
      "Proposed 19 Units Luxury Residential Development at Olawale Dawodu, Ikoyi",
    category: "Electrical & Piping",
    client: "Private Client",
    country: "Nigeria",
    location: "Ikoyi, Lagos",
    address: "Olawale Dawodu, Ikoyi, Lagos",
    startDate: "2022",
    completionDate: "Ongoing",
    summary: "Electrical, Plumbing & Fire Protection",
    servicesProvided:
      "Full electrical and piping scope for a 19-unit luxury residential scheme.",
    description:
      "High-spec residential engineering in Ikoyi — discrete, reliable systems designed around luxury living standards.",
    galleryCount: 5,
    source: "static",
  },
  {
    slug: "nia-victoria-island",
    title:
      "7 Floors Office Development for Nigeria Insurance Association at Saka Tinubu, Victoria Island.",
    category: "Electrical & Piping",
    client: "Nigeria Insurance Association",
    country: "Nigeria",
    location: "Victoria Island, Lagos",
    address: "Saka Tinubu, Victoria Island, Lagos",
    startDate: "2021",
    completionDate: "Completed",
    summary: "Electrical & Mechanical Installation",
    servicesProvided:
      "Electrical distribution, plumbing and fire-fighting systems for a 7-floor office building.",
    description:
      "Commercial office engineering on Victoria Island — structured power, water and fire systems for a multi-tenant professional building.",
    galleryCount: 5,
    source: "static",
  },
];

export function getStaticProject(slug: string) {
  return projectDetails.find((p) => p.slug === slug);
}

export const projectCategories = [
  "All",
  ...Array.from(new Set(projectDetails.map((p) => p.category))),
];

/** Map a Payload project document to our frontend shape */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapPayloadProject(doc: any): ProjectDetail {
  const mediaUrl = (m: unknown): string | null => {
    if (!m || typeof m !== "object") return null;
    const o = m as { url?: string };
    return o.url ?? null;
  };

  const gallery = Array.isArray(doc.gallery)
    ? doc.gallery
        .map((g: { image?: unknown }) => mediaUrl(g?.image))
        .filter(Boolean) as string[]
    : [];

  const coverUrl = mediaUrl(doc.coverImage) || gallery[0] || null;

  return {
    slug: doc.slug,
    title: doc.title,
    category: doc.category,
    client: doc.client,
    country: doc.country || "Nigeria",
    location: doc.location,
    address: doc.address || doc.location,
    startDate: doc.startDate || "",
    completionDate: doc.completionDate || "",
    spaceUsage: doc.spaceUsage || undefined,
    summary: doc.summary,
    servicesProvided: doc.servicesProvided,
    description: doc.description,
    galleryCount: Math.max(gallery.length, 4),
    coverUrl,
    galleryUrls: gallery,
    source: "cms",
  };
}
