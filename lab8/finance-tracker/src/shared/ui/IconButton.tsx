import type { ComponentProps } from 'react'
export default function IconButton(props: ComponentProps<'button'>) {
  return (
    <button type="button" {...props}>
      ×
    </button>
  )
}
