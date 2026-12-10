import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** No markdown body yet — project page shows a short “not updated” note instead. */
export function isProjectContentPending(project: Project): boolean {
  return !project.body?.trim();
}
