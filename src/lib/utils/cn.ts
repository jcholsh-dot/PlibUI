export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

let uidCounter = 0;

export function createId(prefix = 'ui'): string {
  uidCounter += 1;
  return `${prefix}-${uidCounter}`;
}
