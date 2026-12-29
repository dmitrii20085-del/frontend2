import { useRef } from 'react'
import { Button } from '@/shared/ui'
import { useTransactions } from '@/hooks/useTransactions'
import {
  summarize,
  TransactionStats,
  TransactionList,
  ExpenseChart,
  TransactionForm,
} from '@/entities/transaction'
export function DashboardPage() {
  const { items, add, remove } = useTransactions()
  const { income, expense, categories } = summarize(items)
  const dialog = useRef(null)
  return (
    <main>
      <header>
        <h1>
          <span>₽</span> Счёт
        </h1>
        <Button onClick={() => dialog.current.showModal()}>＋ Добавить операцию</Button>
      </header>
      <TransactionStats income={income} expense={expense} />
      <div className="content">
        <TransactionList items={items} onRemove={remove} />
        <ExpenseChart categories={categories} expense={expense} />
      </div>
      <p>Учебная версия · При перезагрузке страницы вернутся примеры операций.</p>
      <TransactionForm onAdd={add} dialog={dialog} />
    </main>
  )
}
