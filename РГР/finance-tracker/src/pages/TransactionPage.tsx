import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getItem } from '@/entities/transaction/api'
import { message } from '@/shared/api'
import { Editor } from '@/features/edit-transaction/Editor'
export default function TransactionPage() {
  const id = Number(useParams().id)
  const query = useQuery({ queryKey: ['transactions', id], queryFn: () => getItem(id), retry: false })
  return (
    <>
      <p>
        <Link to="/">← Все операции</Link>
      </p>
      {query.isPending ? (
        <p>Загрузка…</p>
      ) : query.isError ? (
        <p role="alert">
          {message(query.error)} <button onClick={() => query.refetch()}>Повторить</button>
        </p>
      ) : (
        <Editor key={id} item={query.data} />
      )}
    </>
  )
}
