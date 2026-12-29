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
  const { items, add, remove, busy, error, reload } = useTransactions()
  const { income, expense, categories } = summarize(items)
  const dialog = useRef(null)
  return (
    <main>
      <header>
        <h1>
          <span>₽</span> Счёт
        </h1>
        <Button disabled={busy} onClick={() => dialog.current.showModal()}>
          ＋ Добавить операцию
        </Button>
      </header>
      <aside>
        {error && <span role="alert">{error}</span>}
        {busy && <span role="status">Загрузка…</span>}
        <button disabled={busy} onClick={() => reload()}>
          {error ? 'Повторить' : 'Обновить'}
        </button>
      </aside>
      <TransactionStats income={income} expense={expense} />
      <div className="content">
        <TransactionList items={items} onRemove={remove} busy={busy} />
        <ExpenseChart categories={categories} expense={expense} />
      </div>
      <p>Учебная версия · Данные хранятся до перезапуска сервера.</p>
      <TransactionForm onAdd={add} dialog={dialog} busy={busy} />
    </main>
  )
}
