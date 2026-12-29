import { money } from '@/shared/lib'
function Summary({ label, children }) {
  return (
    <div>
      {label}
      <strong>{children}</strong>
    </div>
  )
}
export function BalanceSummary({ income, expense }) {
  return (
    <section className="summary" aria-live="polite">
      <Summary label="Баланс">{money(income - expense)}</Summary>
      <Summary label="↙ Доходы">{money(income)}</Summary>
      <Summary label="↗ Расходы">{money(expense)}</Summary>
    </section>
  )
}
