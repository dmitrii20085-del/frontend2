export function summarize(items) {
  let income = 0
  let expense = 0
  const categories = {}
  for (const { amount, category } of items) {
    if (amount > 0) income += amount
    else {
      expense -= amount
      categories[category] = (categories[category] ?? 0) - amount
    }
  }
  return { income, expense, categories }
}
