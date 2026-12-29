import { useFilter, filtered } from '@/features/filter-transactions'
import { TransactionRow } from '@/entities/transaction'
import { DeleteTransaction } from '@/features/delete-transaction/DeleteTransaction'
export function TransactionHistory({ items, onRemove, busy }) {
  const { filter, setFilter } = useFilter()
  const visible = filtered(items, filter)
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
        <TransactionRow
          key={item.id}
          item={item}
          action={
            <DeleteTransaction title={item.title} busy={busy} onDelete={() => onRemove(item.id)} />
          }
        />
      ))}
    </section>
  )
}
