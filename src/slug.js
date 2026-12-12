/** The slug of a title: lower case, words joined by hyphens, cut to at most `max` characters. */
export function slugify(title, max) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (max === undefined) return slug;
  return slug.slice(0, max).replace(/-+$/, '');
}
