import { colors } from '../model'
import { money } from '@/shared/lib'
import type { summarize } from '../model/summarize'
export function ExpenseChart({ categories, expense }: ReturnType<typeof summarize>) {
  const rows = Object.entries(categories).sort((a, b) => b[1] - a[1])
  let start = 0
  const segments = rows.map(([name, amount]) => {
    const end = start + (amount / expense) * 100
    const segment = colors[name] + ' ' + start + '% ' + end + '%'
    start = end
    return segment
  })

  return (
    <section>
      <h2>Расходы по категориям</h2>
      {!expense ? (
        <p>Пока нет расходов</p>
      ) : (
        <>
          <div className="chart" style={{ background: 'conic-gradient(' + segments.join(',') + ')' }}>
            <div>
              Всего<strong>{money(expense)}</strong>
            </div>
          </div>
          {rows.map(([name, amount]) => (
            <div className="legend" key={name}>
              <i style={{ background: colors[name] }} />
              {name}
              <b>{money(amount)}</b>
            </div>
          ))}
        </>
      )}
    </section>
  )
}
