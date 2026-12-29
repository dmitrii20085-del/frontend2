import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cache } from '../store'
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={cache}>
      <BrowserRouter>{children}</BrowserRouter>
    </QueryClientProvider>
  )
}
