import { NavLink } from 'react-router-dom'
import { useFilter, filtered } from '@/features/filter-transactions'
import type { Transaction } from '@/entities/transaction'
export function Navigation({ items }: { items: Transaction[] }) {
  const filter = useFilter((state) => state.filter)
  return (
    <nav>
      <NavLink to="/">Операции · {filtered(items, filter).length}</NavLink>
      <NavLink to="/analytics">Аналитика</NavLink>
      <NavLink to="/limits">Лимиты</NavLink>
    </nav>
  )
}
