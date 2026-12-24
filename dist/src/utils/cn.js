export function cn(...parts) {
    return parts.filter(Boolean).join(' ');
}
let uidCounter = 0;
export function createId(prefix = 'ui') {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
}
