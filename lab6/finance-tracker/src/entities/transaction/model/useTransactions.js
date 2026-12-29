import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { list, createItem, deleteItem } from '../api'
import { message } from '@/shared/api'
export function useTransactions() {
  const cache = useQueryClient()
  const queryKey = ['transactions']
  const query = useQuery({ queryKey, queryFn: list, staleTime: 60000, retry: false })
  const mutation = useMutation({
    mutationFn: (action) => (action.kind === 'add' ? createItem(action.item) : deleteItem(action.id)),
    onSuccess: () => cache.invalidateQueries({ queryKey }),
  })
  async function change(action) {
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
    add: (item) => change({ kind: 'add', item }),
    remove: (id) => change({ kind: 'delete', id }),
  }
}
