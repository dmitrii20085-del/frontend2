export interface Transaction {
  id: number
  title: string
  amount: number
  category: string
}

export type Draft = Omit<Transaction, 'id'>
export type Entry = Pick<Transaction, 'amount' | 'category'>

export const colors: Record<string, string> = {
  Продукты: '#58b990',
  Транспорт: '#7594e2',
  Кафе: '#f6987d',
  Покупки: '#a48cda',
  Досуг: '#edbf58',
  Другое: '#87969c',
}

export function validDraft(value: unknown): value is Draft {
  return (
    value !== null &&
    typeof value === 'object' &&
    'title' in value &&
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    value.title.length <= 60 &&
    'amount' in value &&
    typeof value.amount === 'number' &&
    Number.isSafeInteger(value.amount) &&
    value.amount !== 0 &&
    Math.abs(value.amount) < 1e12 &&
    'category' in value &&
    typeof value.category === 'string' &&
    (value.amount > 0 ? value.category === 'Доход' : Object.hasOwn(colors, value.category))
  )
}

export function isTransaction(value: unknown): value is Transaction {
  return (
    validDraft(value) &&
    'id' in value &&
    typeof value.id === 'number' &&
    Number.isSafeInteger(value.id) &&
    value.id > 0
  )
}
