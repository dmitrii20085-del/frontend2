import { createRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'
const root = document.getElementById('root')
if (!root) throw new Error('Не найден контейнер приложения')
createRoot(root).render(<App />)
