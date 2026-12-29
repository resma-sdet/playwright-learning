export function uniqueEmail(prefix = 'pw') {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 10000)}@example.com`;
}
