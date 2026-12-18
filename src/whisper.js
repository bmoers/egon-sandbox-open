export function whisper(text) {
  const lower = text.trim().toLowerCase();
  return lower === '' ? '' : `${lower}...`;
}
