import { afterEach, expect, test } from '@jest/globals'
import { BadRequestException, InternalServerErrorException, NotFoundException } from '@nestjs/common'
import { Ledger } from './ledger'

process.env.FINANCE_DB = ':memory:'
let ledger: Ledger
afterEach(() => ledger.close())

test('POST, PUT, PATCH и DELETE проверяются повторным чтением', () => {
  ledger = new Ledger()
  const draft = { title: 'Кофе', category: 'Кафе', amount: -15000 }
  const { id } = ledger.add(draft)
  expect(ledger.one(id)).toEqual({ id, ...draft })
  const income = { title: 'Оплата', category: 'Доход', amount: 65000 }
  ledger.update(id, income, false)
  expect(ledger.one(id)).toEqual({ id, ...income })
  ledger.update(id, { title: 'Аванс' }, true)
  expect(ledger.one(id)).toEqual({ id, ...income, title: 'Аванс' })
  ledger.remove(id)
  expect(() => ledger.one(id)).toThrow(NotFoundException)
})

test('Некорректные данные дают 400, исходная запись остаётся на месте', () => {
  ledger = new Ledger()
  const original = ledger.one(1)
  for (const body of [
    {},
    { id: 2 },
    { title: ' ' },
    { amount: 0 },
    { amount: 1.5 },
    { category: 'Доход' },
  ]) {
    expect(() => ledger.update(1, body, true)).toThrow(BadRequestException)
  }
  expect(() => ledger.update(1, { title: 'Кино' }, false)).toThrow(BadRequestException)
  expect(ledger.one(1)).toEqual(original)
})

test('Сбой SQLite даёт 500 без технических деталей', () => {
  ledger = new Ledger()
  ledger.close()
  expect(() => ledger.all()).toThrow(InternalServerErrorException)
  expect(() => ledger.all()).toThrow('Не удалось получить список операций')
})
