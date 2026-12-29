import { useState, type SyntheticEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from '@/shared/api'
import { parseAmount, money } from '@/shared/lib'
import { colors } from '@/entities/transaction'
import { describeLimit, fetchLimits, saveLimit } from '@/entities/limit'
import { Button } from '@/shared/ui'

export default function LimitsPage() {
  const cache = useQueryClient()
  const queryKey = ['transactions', 'limits']
  const limits = useQuery({ queryKey, queryFn: fetchLimits, retry: false })
  const save = useMutation({
    mutationFn: saveLimit,
    onSuccess: () => cache.invalidateQueries({ queryKey }),
  })
  const [error, setError] = useState('')

  function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const amount = parseAmount(String(fields.get('limit')).trim())
    if (!amount) return setError('Введите положительную сумму с точностью до копейки.')
    setError('')
    save.mutate({ category: String(fields.get('category')), amount })
  }

  return (
    <div className="content">
      <section>
        <h2>Лимиты расходов</h2>
        <p>Учитываются все операции за всё время.</p>
        {limits.isPending ? (
          <p>Загрузка…</p>
        ) : limits.isError ? (
          <p role="alert">
            {message(limits.error)} <button onClick={() => limits.refetch()}>Повторить</button>
          </p>
        ) : limits.data.length === 0 ? (
          <p>Лимиты пока не заданы</p>
        ) : (
          limits.data.map((row) => (
            <article key={row.category}>
              <header>
                <b>{row.category}</b>
                <span>{money(row.amount)}</span>
              </header>
              <progress aria-label={row.category} value={row.amount - row.remaining} max={row.amount} />
              <span className={row.remaining < 0 ? 'over' : 'positive'}>
                {describeLimit(row.remaining)}
              </span>
            </article>
          ))
        )}
      </section>
      <section>
        <h2>Задать лимит</h2>
        <form
          onSubmit={submit}
          onChange={() => {
            setError('')
            if (!save.isPending) save.reset()
          }}
        >
          <label>
            Категория расходов
            <select name="category">
              {Object.keys(colors).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Лимит, ₽<input name="limit" inputMode="decimal" required />
          </label>
          <Button type="submit" disabled={save.isPending}>
            {save.isPending ? 'Сохранение…' : 'Сохранить лимит'}
          </Button>
          {(error || save.error) && <span role="alert">{error || message(save.error)}</span>}
          {save.isSuccess && <span role="status">Лимит сохранён</span>}
        </form>
        <p>Чтобы изменить лимит, выберите ту же категорию и введите новую сумму.</p>
      </section>
    </div>
  )
}
