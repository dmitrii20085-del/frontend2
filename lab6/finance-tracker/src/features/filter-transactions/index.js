import { create } from 'zustand'
export const useFilter = create((set) => ({
  filter: 'Все',
  setFilter: (filter) => set({ filter }),
}))

export function filtered(items, filter) {
  return items.filter((item) => filter === 'Все' || (item.amount > 0 ? 'Доходы' : 'Расходы') === filter)
}
