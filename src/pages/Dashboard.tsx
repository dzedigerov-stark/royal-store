
import { Link } from 'react-router-dom'
import type { User, Order } from '../types'

interface DashboardProps {
  user: User
  orders: Order[]
  onLogout: () => void
}

function Dashboard({ user, orders, onLogout }: DashboardProps) {
  const totalSpent = orders.reduce(
    (sum, order) => sum + order.total,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <div className="bg-black text-white p-8 rounded-lg">
          <h1 className="text-3xl font-bold">
            Личный кабинет
          </h1>

          <p className="text-gray-300 mt-3">
            Добро пожаловать, {user.name}!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500">Мои заказы</p>
            <h2 className="text-3xl font-bold mt-3">
              {orders.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500">Потрачено</p>
            <h2 className="text-3xl font-bold mt-3">
              {totalSpent} сом
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500">Статус аккаунта</p>
            <h2 className="text-2xl font-bold mt-3">
              Активен
            </h2>
          </div>

        </div>

        <div className="bg-white p-8 rounded-lg mt-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-5">
            Информация об аккаунте
          </h2>

          <p className="mb-3">
            Имя: <strong>{user.name}</strong>
          </p>

          <p className="mb-6">
            Email: <strong>{user.email}</strong>
          </p>

          <Link
            to="/"
            className="inline-block bg-black text-white px-6 py-3 mr-3"
          >
            В магазин
          </Link>

          <button
            onClick={onLogout}
            className="bg-red-600 text-white px-6 py-3"
          >
            Выйти
          </button>
        </div>

        <div className="bg-white p-8 rounded-lg mt-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">
            История заказов
          </h2>

          {orders.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">
                У вас пока нет заказов.
              </p>

              <Link
                to="/"
                className="inline-block bg-black text-white px-8 py-3 mt-5"
              >
                Перейти к покупкам
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.slice().reverse().map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 p-5 rounded-lg"
                >
                  <div className="flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <p className="font-bold">
                        Заказ №{order.id}
                      </p>

                      <p className="text-gray-500 text-sm mt-2">
                        {order.date}
                      </p>
                    </div>

                    <span className="text-green-700 font-bold">
                      {order.status}
                    </span>
                  </div>

                  <div className="border-t mt-4 pt-4">
                    {order.items.map((product, index) => (
                      <div
                        key={`${product.id}-${index}`}
                        className="flex justify-between gap-3 py-2"
                      >
                        <span>{product.name}</span>
                        <span className="font-bold whitespace-nowrap">
                          {product.price} сом
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t mt-3 pt-4 flex justify-between text-lg font-bold">
                    <span>Итого:</span>
                    <span>{order.total} сом</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Dashboard
