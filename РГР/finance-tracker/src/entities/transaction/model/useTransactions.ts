import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { list, createItem, deleteItem } from '../api'
import { message } from '@/shared/api'
import type { Draft } from './index'
type Action = { kind: 'add'; item: Draft } | { kind: 'delete'; id: number }

export function useTransactions() {
  const cache = useQueryClient()
  const queryKey = ['transactions']
  const query = useQuery({ queryKey, queryFn: list, staleTime: 60000, retry: false })
  const mutation = useMutation({
    mutationFn: (action: Action) =>
      action.kind === 'add' ? createItem(action.item) : deleteItem(action.id),
    onSuccess: () => cache.invalidateQueries({ queryKey }),
  })

  async function change(action: Action) {
    try {
      await mutation.mutateAsync(action)
      return true
    } catch {
      return false
    }
  }

  return {
    items: query.data ?? [],
    status: query.status,
    busy: query.isFetching || mutation.isPending,
    error: query.error ? message(query.error) : mutation.error ? message(mutation.error) : '',
    reload: () => {
      mutation.reset()
      void query.refetch()
    },
    add: (item: Draft) => change({ kind: 'add', item }),
    remove: (id: number) => change({ kind: 'delete', id }),
  }
}
