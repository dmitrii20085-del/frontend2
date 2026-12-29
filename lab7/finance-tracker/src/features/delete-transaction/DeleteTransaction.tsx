import { IconButton } from '@/shared/ui'
export function DeleteTransaction({
  title,
  onDelete,
  busy,
}: {
  title: string
  onDelete: () => void
  busy: boolean
}) {
  return <IconButton disabled={busy} aria-label={'Удалить ' + title} onClick={onDelete} />
}
