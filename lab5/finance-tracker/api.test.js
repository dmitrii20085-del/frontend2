import { test } from 'node:test'
import assert from 'node:assert/strict'
import { transactions } from './server.js'

test('Добавление и удаление меняют список, нулевая сумма отклоняется', () => {
  const item = { title: 'Кофе', category: 'Кафе', amount: -15000 }
  const created = transactions('POST', '', item)
  assert.equal(created.status, 201)
  const id = String(created.data.id)
  assert.equal(transactions('GET', '').data[0].id, created.data.id)
  assert.equal(transactions('DELETE', id).status, 204)
  assert.equal(transactions('DELETE', id).status, 404)
  assert.equal(transactions('POST', '', { ...item, amount: 0 }).status, 400)
})
