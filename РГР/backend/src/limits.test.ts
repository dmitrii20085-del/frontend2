import { expect, test } from '@jest/globals'
import { BadRequestException } from '@nestjs/common'
import { checkLimit, remaining } from './limits'
import { Ledger } from './ledger'

test('Разрешены только категории расходов и целые положительные копейки', () => {
  expect(checkLimit({ category: 'Кафе', amount: 1 })).toEqual({ category: 'Кафе', amount: 1 })
  for (const amount of [0, -1, 0.1, '500', 1e12]) {
    expect(() => checkLimit({ category: 'Кафе', amount })).toThrow(BadRequestException)
  }
  expect(() => checkLimit({ category: 'Доход', amount: 100 })).toThrow(BadRequestException)
})

test('Остаток может стать нулевым или отрицательным', () => {
  expect(remaining(100, 0)).toBe(100)
  expect(remaining(100, 100)).toBe(0)
  expect(remaining(100, 101)).toBe(-1)
})

test('SQLite обновляет один лимит, учитывает новые расходы и их удаление', () => {
  process.env.FINANCE_DB = ':memory:'
  const ledger = new Ledger()
  try {
    expect(ledger.limits()).toEqual([])
    ledger.setLimit({ category: 'Другое', amount: 500 })
    const { id } = ledger.add({ title: 'Почта', category: 'Другое', amount: -300 })
    expect(ledger.limits()).toEqual([{ category: 'Другое', amount: 500, remaining: 200 }])
    ledger.setLimit({ category: 'Другое', amount: 250 })
    expect(ledger.limits()).toEqual([{ category: 'Другое', amount: 250, remaining: -50 }])
    ledger.remove(id)
    expect(ledger.limits()[0]?.remaining).toBe(250)
  } finally {
    ledger.close()
  }
})
