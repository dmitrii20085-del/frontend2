import { client, parseList } from '../../../shared/api'
import { isTransaction, type Draft, type Transaction } from '../model'
export async function list(): Promise<Transaction[]> {
  const { data } = await client.get<unknown>('/transactions')
  return parseList(data, isTransaction)
}

export async function createItem(item: Draft) {
  await client.post('/transactions', item)
}

export async function deleteItem(id: number) {
  await client.delete('/transactions/' + id)
}

export async function getItem(id: number) {
  const { data } = await client.get<unknown>('/transactions/' + id)
  if (!isTransaction(data) || data.id !== id) throw new Error('Некорректная операция')
  return data
}

export type Edit = { method: 'put'; data: Draft } | { method: 'patch'; data: Pick<Draft, 'title'> }

export async function updateItem(id: number, edit: Edit) {
  await client.request({ url: '/transactions/' + id, ...edit })
}
