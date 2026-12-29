import { Routes, Route } from 'react-router-dom'
import { DashboardPage } from '@/pages/DashboardPage'
import { AnalyticsPage } from '@/pages/AnalyticsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import type { HistoryProps } from '@/widgets/transaction-history/TransactionHistory'
import type { summarize } from '@/entities/transaction'
import TransactionPage from '@/pages/TransactionPage'
import LimitsPage from '@/pages/LimitsPage'
export function AppRouter({
  items,
  onRemove,
  busy,
  totals,
}: HistoryProps & { totals: ReturnType<typeof summarize> }) {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage items={items} onRemove={onRemove} busy={busy} />} />
      <Route path="/analytics" element={<AnalyticsPage {...totals} />} />
      <Route path="/limits" element={<LimitsPage />} />
      <Route path="/transactions/:id" element={<TransactionPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
