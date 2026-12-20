
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import { products } from '../products'
import type { Product } from '../types'

interface HomeProps {
  cart: Product[]
  onAddToCart: (product: Product) => void
}

function Home({ cart, onAddToCart }: HomeProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Все')

  const categories = [
    'Все',
    'Футболки',
    'Худи',
    'Куртки',
    'Рубашки',
    'Брюки'
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'Все' || product.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cart.length} />

      <main>
        <section className="px-6 md:px-8 py-20 md:py-28 text-center bg-gray-100">
          <p className="text-gray-500 tracking-widest mb-4">
            NEW COLLECTION 2026
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-widest">
            ROYAL STORE
          </h1>

          <p className="mt-5 text-gray-500 text-lg">
            Магазин современной одежды
          </p>

<button
  type="button"
  onClick={() => {
    const collection = document.getElementById('collection')

    if (collection) {
      collection.scrollIntoView({ behavior: 'smooth' })
    }
  }}
  className="inline-block mt-8 bg-black text-white px-10 py-4 hover:bg-gray-800"
>
  Смотреть коллекцию
</button>

        </section>

        <section
          id="collection"
          className="px-6 md:px-8 py-12 max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold">
              Наша коллекция
            </h2>

            <p className="font-bold">
              Корзина: {cart.length} товаров
            </p>
          </div>

          <input
            type="text"
            placeholder="Поиск одежды..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 px-5 py-3 mb-6 outline-none focus:border-black"
          />

          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2 border transition ${
                  category === item
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-black border-gray-300 hover:border-black'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="text-gray-500 mb-6">
            Найдено товаров: {filteredProducts.length}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-16">
              Товары не найдены
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
