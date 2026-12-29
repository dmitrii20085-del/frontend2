import { client } from '@/shared/api'
import { validDraft } from './model'
export async function list() {
  const { data } = await client.get('/transactions')
  if (!Array.isArray(data) || !data.every((row) => validDraft(row) && Number.isSafeInteger(row.id))) {
    throw new Error('Некорректный список операций')
  }
  return data
}

export const createItem = (item) => client.post('/transactions', item)
export const deleteItem = (id) => client.delete('/transactions/' + id)
