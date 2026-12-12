/** The text in title case: first letter of each word in upper case, the rest in lower case. */
export function titleCase(text) {
  return text.toLowerCase().replace(/(^|\s)(\S)/g, (_, space, ch) => space + ch.toUpperCase());
}
