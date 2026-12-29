import type { Transaction } from '@/entities/transaction'
import { create } from 'zustand'
export const useFilter = create<{ filter: string; setFilter: (filter: string) => void }>((set) => ({
  filter: 'Все',
  setFilter: (filter) => set({ filter }),
}))

export function filtered(items: Transaction[], filter: string) {
  return items.filter((item) => filter === 'Все' || (item.amount > 0 ? 'Доходы' : 'Расходы') === filter)
}
