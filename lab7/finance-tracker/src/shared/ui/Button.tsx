import type { ComponentProps } from 'react'

export default function Button({ children, ...props }: ComponentProps<'button'>) {
  return (
    <button type="button" className="primary" {...props}>
      {children}
    </button>
  )
}
