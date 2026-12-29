import { IconButton } from '@/shared/ui'
export function DeleteTransaction({ title, onDelete, busy }) {
  return <IconButton disabled={busy} aria-label={'Удалить ' + title} onClick={onDelete} />
}
