export function parseAmount(value: string) {
  if (!/^\d{1,10}([.,]\d{1,2})?$/.test(value)) return null
  const [rubles, cents = ''] = value.split(/[.,]/)
  return Number(rubles) * 100 + Number(cents.padEnd(2, '0')) || null
}
