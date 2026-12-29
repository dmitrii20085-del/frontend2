import { useRef, useState } from 'react'

const examples = [
  { id: 1, title: 'Супермаркет', category: 'Продукты', amount: -327050 },
  { id: 2, title: 'Зарплата', category: 'Доход', amount: 8500000 },
  { id: 3, title: 'Проездной', category: 'Транспорт', amount: -210000 },
  { id: 4, title: 'Кофейня', category: 'Кафе', amount: -85000 },
  { id: 5, title: 'Кроссовки', category: 'Покупки', amount: -485000 },
  { id: 6, title: 'Билеты в кино', category: 'Досуг', amount: -145000 },
]

export function useTransactions() {
  const [items, setItems] = useState(examples)
  const nextId = useRef(examples.length + 1)

  function add(item) {
    const id = nextId.current++
    setItems((previous) => [{ ...item, id }, ...previous])
  }

  function remove(id) {
    setItems((previous) => previous.filter((item) => item.id !== id))
  }

  return { items, add, remove }
}
