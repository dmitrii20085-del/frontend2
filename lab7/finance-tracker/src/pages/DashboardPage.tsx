import { TransactionHistory, type HistoryProps } from '@/widgets/transaction-history/TransactionHistory'
export function DashboardPage(props: HistoryProps) {
  return <TransactionHistory {...props} />
}
