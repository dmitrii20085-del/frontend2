import { colors } from './model'
import { money } from '@/shared/lib'
import { IconButton } from '@/shared/ui'
export function TransactionRow({ item, onRemove, busy }) {
  return (
    <div className="row">
      <span
        className="badge"
        aria-hidden="true"
        style={{ background: (colors[item.category] ?? '#58b990') + '30' }}
      >
        {item.amount > 0 ? '↙' : '↗'}
      </span>
      <div>
        {item.title}
        <small>{item.category}</small>
      </div>
      <b className={item.amount > 0 ? 'positive' : ''}>
        {item.amount > 0 && '+'}
        {money(item.amount)}
      </b>
      <IconButton
        disabled={busy}
        aria-label={'Удалить ' + item.title}
        onClick={() => onRemove(item.id)}
      />
    </div>
  )
}
