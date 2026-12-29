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
