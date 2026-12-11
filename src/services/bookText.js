// Tidies book titles typed into the admin tools before they are shown on the website.
// File names cannot contain ":", so some titles arrived with "_" in its place
// ("The Power of hope_ Overcoming..."). The saved record is not changed.
export const cleanTitle = (title) =>
  String(title || '')
    .replace(/\s*_\s+/g, ': ')
    .replace(/\s{2,}/g, ' ')
    .trim();
