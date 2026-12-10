/** Split `contributors` frontmatter: semicolons between names. */
export function contributorNames(contributors?: string): string[] {
  if (!contributors?.trim()) return [];
  return contributors.split(';').map((name) => name.trim()).filter(Boolean);
}