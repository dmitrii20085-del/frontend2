import { useRef } from 'react'
import { Button } from '@/shared/ui'
import { useTransactions, summarize } from '@/entities/transaction'
import { AppRouter } from '@/app/router'
import { BalanceSummary } from '@/widgets/balance-summary/BalanceSummary'
import { Navigation } from '@/widgets/Navigation'
import { TransactionForm } from '@/features/create-transaction/TransactionForm'
export function App() {
  const { items, add, remove, busy, error, reload, status } = useTransactions()
  const totals = summarize(items)
  const { income, expense } = totals
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <main>
      <header>
        <h1>
          <span>₽</span> Счёт
        </h1>
        <Button disabled={busy} onClick={() => dialog.current?.showModal()}>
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
      {status === 'pending' ? (
        <p>Получаем операции…</p>
      ) : status === 'error' ? (
        <p>Не удалось обновить данные.</p>
      ) : (
        <>
          <Navigation items={items} />
          <BalanceSummary income={income} expense={expense} />
          <AppRouter items={items} busy={busy} onRemove={remove} totals={totals} />
        </>
      )}
      <p>Учебная версия · Данные хранятся до перезапуска сервера.</p>
      <TransactionForm onAdd={add} dialog={dialog} busy={busy} />
    </main>
  )
}
