export const colors = {
  Продукты: '#58b990',
  Транспорт: '#7594e2',
  Кафе: '#f6987d',
  Покупки: '#a48cda',
  Досуг: '#edbf58',
  Другое: '#87969c',
}

export function validDraft(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    value.title.length <= 60 &&
    Number.isSafeInteger(value.amount) &&
    value.amount !== 0 &&
    Math.abs(value.amount) < 1e12 &&
    typeof value.category === 'string' &&
    (value.amount > 0 ? value.category === 'Доход' : Object.hasOwn(colors, value.category))
  )
}
