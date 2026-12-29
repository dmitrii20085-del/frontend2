import { client, parseList } from '../../../shared/api'
import { isTransaction } from '../model'
export async function list() {
  const { data } = await client.get('/transactions')
  return parseList(data, isTransaction)
}
export async function createItem(item) {
  await client.post('/transactions', item)
}
export async function deleteItem(id) {
  await client.delete('/transactions/' + id)
}
