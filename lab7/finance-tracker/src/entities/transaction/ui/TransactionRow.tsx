import { colors } from '../model'
import { money } from '@/shared/lib'
import type { Transaction } from '../model'
import type { ReactNode } from 'react'
export function TransactionRow({ item, action }: { item: Transaction; action: ReactNode }) {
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
      {action}
    </div>
  )
}
