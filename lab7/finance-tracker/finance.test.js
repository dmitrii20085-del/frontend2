import test from 'node:test'
import assert from 'node:assert/strict'
import { parseAmount } from './src/shared/lib/validation.ts'
import { summarize } from './src/entities/transaction/model/summarize.ts'

test('Суммы переводятся в копейки без округления лишних знаков', () => {
  assert.equal(parseAmount('12,30'), 1230)
  assert.equal(parseAmount('0.01'), 1)
  for (const value of ['', '0', '-2', '1.234', '1e3', '9999999999999999']) {
    assert.equal(parseAmount(value), null)
  }
})

test('Баланс и категории учитывают знак каждой операции', () => {
  assert.deepEqual(summarize([]), { income: 0, expense: 0, categories: {} })
  assert.deepEqual(
    summarize([{ amount: 500 }, { amount: -120, category: 'Еда' }, { amount: -35, category: 'Еда' }]),
    { income: 500, expense: 155, categories: { Еда: 155 } },
  )
})
