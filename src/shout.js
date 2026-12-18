export function shout(text) {
  const upper = text.trim().toUpperCase();
  if (upper === '') return '';
  return upper.endsWith('!') ? upper : `${upper}!`;
}
