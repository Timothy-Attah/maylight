import { getPayload } from "payload";
import config from "@payload-config";
import {
  mapPayloadProject,
  projectDetails,
  getStaticProject,
  type ProjectDetail,
} from "./projects";

export async function getPayloadClient() {
  return getPayload({ config });
}

export async function getPublishedProjects(): Promise<ProjectDetail[]> {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "projects",
      where: { published: { equals: true } },
      sort: "-updatedAt",
      depth: 2,
      limit: 100,
    });
    if (result.docs.length > 0) {
      return result.docs.map(mapPayloadProject);
    }
  } catch {
    // CMS offline — fall through
  }
  return projectDetails;
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetail | null> {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "projects",
      where: {
        and: [
          { slug: { equals: slug } },
          { published: { equals: true } },
        ],
      },
      depth: 2,
      limit: 1,
    });
    if (result.docs[0]) {
      return mapPayloadProject(result.docs[0]);
    }
  } catch {
    // fall through
  }
  return getStaticProject(slug) ?? null;
}

export async function getAllProjectSlugs(): Promise<string[]> {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "projects",
      where: { published: { equals: true } },
      limit: 200,
      depth: 0,
    });
    if (result.docs.length > 0) {
      return result.docs.map((d) => d.slug as string);
    }
  } catch {
    // fall through
  }
  return projectDetails.map((p) => p.slug);
}
