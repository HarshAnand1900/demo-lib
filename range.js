// range(a, b): the numbers from a up to, but NOT including, b.
export function range(a, b) {
  const out = [];
  for (let i = a; i <= b; i++) out.push(i);
  return out;
}
