import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { cache } from '../store'
export function Providers({ children }) {
  return (
    <QueryClientProvider client={cache}>
      <BrowserRouter>{children}</BrowserRouter>
    </QueryClientProvider>
  )
}
