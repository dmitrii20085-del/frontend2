import { expect, test } from '@jest/globals'
import { isLimit, describeLimit } from '../src/entities/limit'

test('Отображение остатка, исчерпания и перерасхода', () => {
  expect(describeLimit(12500)).toMatch(/Осталось 125\s₽/)
  expect(describeLimit(0)).toBe('Лимит исчерпан')
  expect(describeLimit(-100)).toMatch(/Перерасход 1\s₽/)
})

test('Проверка лимитов из API', () => {
  const valid = { category: 'Кафе', amount: 500, remaining: -200 }
  expect(isLimit(valid)).toBe(true)
  expect(isLimit({ ...valid, remaining: 501 })).toBe(false)
  expect(isLimit({ ...valid, amount: '500' })).toBe(false)
  expect(isLimit({ ...valid, category: 'Доход' })).toBe(false)
})
