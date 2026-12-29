import { NavLink } from 'react-router-dom'
export function NotFoundPage() {
  return (
    <p>
      Страница не найдена. <NavLink to="/">К операциям</NavLink>
    </p>
  )
}
