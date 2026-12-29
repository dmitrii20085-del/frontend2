import { colors } from '../model'
import { money } from '@/shared/lib'
import { NavLink } from 'react-router-dom'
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
        <NavLink to={'/transactions/' + item.id}>{item.title}</NavLink>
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
