import { useState, type SyntheticEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateItem, type Edit } from '@/entities/transaction/api'
import { message } from '@/shared/api'
import { colors, type Transaction } from '@/entities/transaction'
import { parseAmount, money } from '@/shared/lib'
import { Button } from '@/shared/ui'

export function Editor({ item }: { item: Transaction }) {
  const [income, setIncome] = useState(item.amount > 0)
  const [error, setError] = useState('')
  const cache = useQueryClient()
  const save = useMutation({
    mutationFn: (edit: Edit) => updateItem(item.id, edit),
    onSuccess: () => cache.invalidateQueries({ queryKey: ['transactions'] }),
  })

  function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = String(fields.get('title')).trim()
    setError('')
    if (!title) return setError('Введите название')
    if (
      event.nativeEvent instanceof SubmitEvent &&
      event.nativeEvent.submitter?.getAttribute('value') === 'rename'
    ) {
      save.mutate({ method: 'patch', data: { title } })
      return
    }
    const amount = parseAmount(String(fields.get('amount')).trim())
    if (!amount) return setError('Проверьте сумму')
    save.mutate({
      method: 'put',
      data: {
        title,
        amount: income ? amount : -amount,
        category: income ? 'Доход' : String(fields.get('category')),
      },
    })
  }

  return (
    <section>
      <h2>
        {item.title} · {money(item.amount)}
      </h2>
      <form onSubmit={submit}>
        <label>
          Название
          <input name="title" defaultValue={item.title} required maxLength={60} />
        </label>
        <button type="submit" value="rename" disabled={save.isPending}>
          Изменить только название
        </button>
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
          Сумма, ₽<input name="amount" inputMode="decimal" defaultValue={Math.abs(item.amount) / 100} />
        </label>
        {!income && (
          <label>
            Категория
            <select name="category" defaultValue={item.category}>
              {Object.keys(colors).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        )}
        <Button type="submit" disabled={save.isPending}>
          Сохранить все поля
        </Button>
        {save.isPending && <span role="status">Сохранение…</span>}
        {(error || save.error) && <span role="alert">{error || message(save.error)}</span>}
        {save.isSuccess && !error && <span role="status">Изменения сохранены</span>}
      </form>
    </section>
  )
}
