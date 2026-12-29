/**
 * What the C program on the page about the project prints, read from its code. Spam bots
 * search pages and repositories for addresses, so ours is written nowhere else.
 */
export function contactAddress(program) {
  const [who, where] = [...program.matchAll(/= "([^"]+)";/g)].map((m) => m[1]);
  const [, sign] = program.match(/, (\d+), /);
  return who + String.fromCharCode(sign) + where;
}
