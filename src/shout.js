export function shout(text) {
  const upper = text.trim().toUpperCase();
  if (upper === '') return '';
  return upper.endsWith('!') ? upper : `${upper}!`;
}

// Run as a script (`bun run shout <text>`): print the arguments shouted.
if (import.meta.main) console.log(shout(process.argv.slice(2).join(' ')));
