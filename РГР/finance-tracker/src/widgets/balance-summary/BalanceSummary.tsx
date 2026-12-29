import { money } from '@/shared/lib'
import type { ReactNode } from 'react'
function Summary({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      {label}
      <strong>{children}</strong>
    </div>
  )
}

export function BalanceSummary({ income, expense }: { income: number; expense: number }) {
  return (
    <section className="summary" aria-live="polite">
      <Summary label="Баланс">{money(income - expense)}</Summary>
      <Summary label="↙ Доходы">{money(income)}</Summary>
      <Summary label="↗ Расходы">{money(expense)}</Summary>
    </section>
  )
}
