import { useState } from 'react'
import { TransactionRow } from './TransactionRow'
export function TransactionList({ items, onRemove, busy }) {
  const [filter, setFilter] = useState('Все')
  const visible = items.filter(
    (item) => filter === 'Все' || (item.amount > 0 ? 'Доходы' : 'Расходы') === filter,
  )
  return (
    <section>
      <header>
        <h2>Операции</h2>
        <select
          aria-label="Фильтр операций"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option>Все</option>
          <option>Доходы</option>
          <option>Расходы</option>
        </select>
      </header>
      {!visible.length && <p>Нет операций</p>}
      {visible.map((item) => (
        <TransactionRow key={item.id} item={item} onRemove={onRemove} busy={busy} />
      ))}
    </section>
  )
}
