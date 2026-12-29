import { money } from '@/shared/lib'
export function TransactionStats({ income, expense }) {
  return (
    <section className="summary" aria-live="polite">
      <div>
        Баланс<strong>{money(income - expense)}</strong>
      </div>
      <div>
        ↙ Доходы<strong>{money(income)}</strong>
      </div>
      <div>
        ↗ Расходы<strong>{money(expense)}</strong>
      </div>
    </section>
  )
}
