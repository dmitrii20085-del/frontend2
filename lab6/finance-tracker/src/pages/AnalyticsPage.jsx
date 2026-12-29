import { ExpenseChart } from '@/entities/transaction'
export function AnalyticsPage(totals) {
  return <ExpenseChart {...totals} />
}
