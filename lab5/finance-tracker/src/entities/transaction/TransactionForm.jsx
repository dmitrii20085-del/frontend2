import { useState } from 'react'
import { Button, IconButton } from '@/shared/ui'
import { parseAmount } from '@/shared/lib'
import { colors } from './model'
export function TransactionForm({ onAdd, dialog, busy }) {
  const [income, setIncome] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = fields.get('title').trim()
    const amount = parseAmount(fields.get('amount').trim())
    if (!title) return setError('Введите название операции.')
    if (!amount)
      return setError('Введите положительную сумму до 10 цифр и не более двух знаков после запятой.')
    const saved = await onAdd({
      title,
      amount: income ? amount : -amount,
      category: income ? 'Доход' : fields.get('category'),
    })
    if (!saved) return setError('Сохранить не удалось. Попробуйте ещё раз.')
    dialog.current.close()
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="heading"
      onClose={() => {
        dialog.current.querySelector('form').reset()
        setIncome(false)
        setError('')
      }}
    >
      <form onSubmit={submit}>
        <header>
          <h2 id="heading">Новая операция</h2>
          <IconButton aria-label="Закрыть" onClick={() => dialog.current.close()} />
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
          Сумма, ₽<input name="amount" required inputMode="decimal" placeholder="0,00" />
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
