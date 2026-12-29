import { ExpenseChart, type summarize } from '@/entities/transaction'
export function AnalyticsPage(totals: ReturnType<typeof summarize>) {
  return <ExpenseChart {...totals} />
}
