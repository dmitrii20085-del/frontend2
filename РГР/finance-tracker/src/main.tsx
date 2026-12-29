import { createRoot } from 'react-dom/client'
import { App } from './App'
import { Providers } from './app/providers'
import './shared/styles/style.css'
const root = document.getElementById('root')
if (!root) throw new Error('Не найден контейнер приложения')
createRoot(root).render(
  <Providers>
    <App />
  </Providers>,
)
