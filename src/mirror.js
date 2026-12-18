export function mirror(text) {
  return `${[...text].reverse().join('')}${text}`;
}
