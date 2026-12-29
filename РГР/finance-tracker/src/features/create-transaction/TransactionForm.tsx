import { useState } from 'react'
import { Button, IconButton } from '@/shared/ui'
import { parseAmount } from '@/shared/lib'
import { colors, type Draft } from '@/entities/transaction'
import type { ChangeEvent, SyntheticEvent, RefObject } from 'react'
import type { PendingProps } from '@/shared/ui/types'
interface FormProps extends PendingProps {
  onAdd: (item: Draft) => Promise<boolean>
  dialog: RefObject<HTMLDialogElement | null>
}

export function TransactionForm({ onAdd, dialog, busy }: FormProps) {
  const [income, setIncome] = useState(false)
  const [error, setError] = useState('')

  const [amountText, setAmountText] = useState('')
  function changeAmount(event: ChangeEvent<HTMLInputElement>) {
    setAmountText(event.target.value)
  }

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = String(fields.get('title')).trim()
    const amount = parseAmount(amountText.trim())
    if (!title) return setError('Введите название операции.')
    if (!amount)
      return setError('Введите положительную сумму до 10 цифр и не более двух знаков после запятой.')
    const saved = await onAdd({
      title,
      amount: income ? amount : -amount,
      category: income ? 'Доход' : String(fields.get('category')),
    })
    if (!saved) return setError('Сохранить не удалось. Попробуйте ещё раз.')
    dialog.current?.close()
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="heading"
      onClose={() => {
        dialog.current?.querySelector('form')?.reset()
        setAmountText('')
        setIncome(false)
        setError('')
      }}
    >
      <form onSubmit={submit}>
        <header>
          <h2 id="heading">Новая операция</h2>
          <IconButton aria-label="Закрыть" onClick={() => dialog.current?.close()} />
        </header>
        <label>
          Тип
          <select
            value={income ? 'income' : 'expense'}
            onChange={(event) => setIncome(event.target.value === 'income')}
          >
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
        </label>
        <label>
          Название
          <input name="title" required maxLength={60} />
        </label>
        <label>
          Сумма, ₽
          <input
            name="amount"
            value={amountText}
            onChange={changeAmount}
            required
            inputMode="decimal"
            placeholder="0,00"
          />
        </label>
        {!income && (
          <label>
            Категория
            <select name="category">
              {Object.keys(colors).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        )}
        {error && <span role="alert">{error}</span>}
        <Button disabled={busy} type="submit">
          {busy ? 'Сохранение…' : 'Сохранить'}
        </Button>
      </form>
    </dialog>
  )
}
