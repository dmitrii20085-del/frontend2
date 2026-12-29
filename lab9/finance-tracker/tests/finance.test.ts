import { test, expect } from '@jest/globals'
import { parseAmount } from '../src/shared/lib/validation'
import { summarize } from '../src/entities/transaction/model/summarize'

test('Суммы переводятся в копейки без округления лишних знаков', () => {
  expect(parseAmount('12,30')).toBe(1230)
  expect(parseAmount('0.01')).toBe(1)
  for (const value of ['', '0', '-2', '1.234', '1e3', '9999999999999999']) {
    expect(parseAmount(value)).toBeNull()
  }
})

test('Доходы и расходы группируются независимо', () => {
  expect(summarize([])).toEqual({ income: 0, expense: 0, categories: {} })
  expect(
    summarize([
      { amount: 500, category: 'Доход' },
      { amount: -120, category: 'Кафе' },
      { amount: -35, category: 'Кафе' },
    ]),
  ).toEqual({ income: 500, expense: 155, categories: { Кафе: 155 } })
})
