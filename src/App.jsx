import { useState } from 'react'
import ProductItem from './ProductItem.jsx'
import './App.css'

const MAX_COUNT = 25
function parseProductPrompt(raw) {
  const trimmed = raw.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return null
  const name = trimmed.slice(0, lastSpace).trim()
  const priceStr = trimmed.slice(lastSpace + 1).trim()
  const price = Number(priceStr)
  if (!name || !Number.isFinite(price)) return null
  return { name, price }
}

function App() {
  const data = [
    { id: 1, name: 'Велосипед', price: 1000, count: 1 },
    { id: 2, name: 'Самокат', price: 700, count: 1 },
    { id: 3, name: 'Ролики', price: 1300, count: 2 },
    { id: 4, name: 'Сноуборд', price: 19000, count: 4 },
  ]

  const [products, setProducts] = useState(data)

  const handleAddProduct = () => {
    const input = window.prompt(
        'Введите название и цену (Пример: Велосипед 1000)',
    )
    if (input === null) return
    const parsed = parseProductPrompt(input)
    if (!parsed)
    {
      window.alert('Неверный формат. Пример: Велосипед 1000')
      return
    }
    setProducts((prev) =>
        [
      ...prev,
      { id: Date.now(), name: parsed.name, price: parsed.price, count: 1 },
    ]
    )
  }

  const handleIncrement = (id) => {
    setProducts((prev) =>
        prev.map((p) =>
            p.id === id ? { ...p, count: Math.min(MAX_COUNT, p.count + 1) } : p,
        ),
    )
  }

  const handleDecrement = (id) => {
    setProducts((prev) =>
        prev.flatMap((p) => {
          if (p.id !== id) return [p]
          const next = p.count - 1
          if (next === 0) return []
          return [{ ...p, count: next }]
        }),
    )
  }

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
      <div className="app">
        <header className="app__header">
          <h1 className="app__title">Товары</h1>
          <button type="button" className="app__add-btn" onClick={handleAddProduct}>
            Добавить товар
          </button>
        </header>
        <ul className="app__list">
          {products.map((item) => (
              <li key={item.id} className="app__list-item">
                <ProductItem
                    id={item.id}
                    name={item.name}
                    price={item.price}
                    count={item.count}
                    onIncrement={handleIncrement}
                    onDecrement={handleDecrement}
                    onDelete={handleDelete}
                />
              </li>
          ))
          }
        </ul>
      </div>
  )
}
export default App
