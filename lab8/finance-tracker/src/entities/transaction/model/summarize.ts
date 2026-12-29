import type { Entry } from './index'
export function summarize(items: Entry[]) {
  let income = 0
  let expense = 0
  const categories: Record<string, number> = {}
  for (const { amount, category } of items) {
    if (amount > 0) income += amount
    else {
      expense -= amount
      categories[category] = (categories[category] ?? 0) - amount
    }
  }
  return { income, expense, categories }
}
