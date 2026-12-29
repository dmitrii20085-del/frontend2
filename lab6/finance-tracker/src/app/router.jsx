import { Routes, Route } from 'react-router-dom'
import { DashboardPage } from '@/pages/DashboardPage'
import { AnalyticsPage } from '@/pages/AnalyticsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
export function AppRouter({ items, onRemove, busy, totals }) {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage items={items} onRemove={onRemove} busy={busy} />} />
      <Route path="/analytics" element={<AnalyticsPage {...totals} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
