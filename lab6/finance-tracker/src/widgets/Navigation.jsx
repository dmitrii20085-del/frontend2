import { NavLink } from 'react-router-dom'
import { useFilter, filtered } from '@/features/filter-transactions'
export function Navigation({ items }) {
  const filter = useFilter((state) => state.filter)
  return (
    <nav>
      <NavLink to="/">Операции · {filtered(items, filter).length}</NavLink>
      <NavLink to="/analytics">Аналитика</NavLink>
    </nav>
  )
}
