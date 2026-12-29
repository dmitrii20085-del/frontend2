import { useState, useEffect } from 'react'
import { list, createItem, deleteItem } from '@/entities/transaction/api'

export function useTransactions() {
  const [items, setItems] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function reload() {
    setBusy(true)
    setError('')
    try {
      setItems(await list())
    } catch {
      setError('Не удалось загрузить операции.')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    void reload()
  }, [])

  async function change(action) {
    setBusy(true)
    try {
      await action()
    } catch {
      setError('Не удалось изменить список.')
      setBusy(false)
      return false
    }
    await reload()
    return true
  }

  return {
    items,
    busy,
    error,
    reload,
    add: (item) => change(() => createItem(item)),
    remove: (id) => change(() => deleteItem(id)),
  }
}
