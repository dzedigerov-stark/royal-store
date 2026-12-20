
import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface CartProps {
  cart: Product[]
  onRemove: (index: number) => void
  isLoggedIn: boolean
  onCheckout: () => void
}

function Cart({
  cart,
  onRemove,
  isLoggedIn,
  onCheckout
}: CartProps) {
  const totalPrice = cart.reduce(
    (total, product) => total + product.price,
    0
  )

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <Link to="/" className="text-gray-500 hover:text-black">
          ← Вернуться в магазин
        </Link>

        <h1 className="text-4xl font-bold mt-8 mb-10">
          Моя корзина
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-lg">
            <h2 className="text-2xl font-bold">
              Корзина пуста
            </h2>

            <p className="text-gray-500 mt-3">
              Добавьте товары из нашего каталога.
            </p>

            <Link
              to="/"
              className="inline-block bg-black text-white px-8 py-3 mt-6"
            >
              Перейти в магазин
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((product, index) => (
                <div
                  key={`${product.id}-${index}`}
                  className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-5"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-28 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h2 className="font-bold text-lg">
                      {product.name}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      {product.category}
                    </p>

                    <p className="font-bold mt-2">
                      {product.price} сом
                    </p>
                  </div>

                  <button
                    onClick={() => onRemove(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mt-8">
              <div className="flex justify-between text-lg">
                <span>Количество товаров:</span>
                <span className="font-bold">{cart.length}</span>
              </div>

              <div className="flex justify-between text-2xl font-bold mt-5">
                <span>Итого:</span>
                <span>{totalPrice} сом</span>
              </div>

              {isLoggedIn ? (
                <button
                  onClick={onCheckout}
                  className="w-full bg-black text-white py-4 mt-6 hover:bg-gray-800"
                >
                  Оформить заказ
                </button>
              ) : (
                <div className="mt-6 text-center">
                  <p className="text-gray-500 mb-4">
                    Чтобы оформить заказ, войдите в аккаунт.
                  </p>

                  <Link
                    to="/login"
                    className="block w-full bg-black text-white py-4 hover:bg-gray-800"
                  >
                    Войти и оформить заказ
                  </Link>
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  )
}

export default Cart
