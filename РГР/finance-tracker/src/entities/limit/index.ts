import { client, parseList } from '../../shared/api'
import { colors } from '../transaction/model'
import { money } from '../../shared/lib'

interface Limit {
  category: string
  amount: number
  remaining: number
}

export function isLimit(value: unknown): value is Limit {
  return (
    !!value &&
    typeof value === 'object' &&
    'category' in value &&
    typeof value.category === 'string' &&
    Object.hasOwn(colors, value.category) &&
    'amount' in value &&
    typeof value.amount === 'number' &&
    Number.isSafeInteger(value.amount) &&
    value.amount > 0 &&
    'remaining' in value &&
    typeof value.remaining === 'number' &&
    Number.isSafeInteger(value.remaining) &&
    value.remaining <= value.amount
  )
}

export function describeLimit(remaining: number) {
  if (remaining === 0) return 'Лимит исчерпан'
  return (remaining < 0 ? 'Перерасход ' : 'Осталось ') + money(Math.abs(remaining))
}

export async function fetchLimits() {
  const { data } = await client.get<unknown>('/limits')
  return parseList(data, isLimit)
}

export async function saveLimit(limit: Omit<Limit, 'remaining'>) {
  await client.put('/limits', limit)
}
