import { afterEach, expect, jest, test } from '@jest/globals'
import { client } from '../src/shared/api'
import { list } from '../src/entities/transaction/api'

afterEach(() => {
  jest.restoreAllMocks()
})

test('Загрузка сохраняет корректную операцию', async () => {
  const data = [{ id: 1, title: 'Кофе', category: 'Кафе', amount: -12500 }]
  jest.spyOn(client, 'get').mockResolvedValue({ data })
  await expect(list()).resolves.toEqual(data)
  expect(client.get).toHaveBeenCalledWith('/transactions')
})

test('Некорректная запись отклоняется', async () => {
  jest.spyOn(client, 'get').mockResolvedValue({ data: [{ id: 0 }] })
  await expect(list()).rejects.toThrow('Некорректный ответ')
})

test('Сетевая ошибка передаётся вызывающему коду', async () => {
  jest.spyOn(client, 'get').mockRejectedValue(new Error('Нет сети'))
  await expect(list()).rejects.toThrow('Нет сети')
})
