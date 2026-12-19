export function repeat(text, times) {
  return text.repeat(times);
}

export function repeatWith(text, times, separator) {
  return Array(times).fill(text).join(separator);
}
