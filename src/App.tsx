
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import Cart from './pages/Cart'

import type { Product, User, Order } from './types'

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) as T : fallback
  } catch {
    return fallback
  }
}

function App() {
  const navigate = useNavigate()

  const [cart, setCart] = useState<Product[]>(() =>
    readStorage<Product[]>('royalCart', [])
  )

  const [user, setUser] = useState<User | null>(() =>
    readStorage<User | null>('royalUser', null)
  )

  const [users, setUsers] = useState<User[]>(() =>
    readStorage<User[]>('royalUsers', [])
  )

  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>('royalOrders', [])
  )

  useEffect(() => {
    localStorage.setItem('royalCart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('royalUser', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem('royalUsers', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem('royalOrders', JSON.stringify(orders))
  }, [orders])

  const handleAddToCart = (product: Product) => {
    setCart((previousCart) => [...previousCart, product])
  }

  const handleRemoveFromCart = (index: number) => {
    setCart((previousCart) =>
      previousCart.filter((_, i) => i !== index)
    )
  }

  const handleRegister = (newUser: User) => {
    setUsers((previousUsers) => [...previousUsers, newUser])
  }

  const handleLogin = (email: string, password: string) => {
    const foundUser = users.find(
      (item) => item.email === email && item.password === password
    )

    if (foundUser) {
      setUser(foundUser)
      return true
    }

    return false
  }

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  const handleCheckout = () => {
    if (!user || cart.length === 0) return

    const newOrder: Order = {
      id: Date.now(),
      userEmail: user.email,
      items: [...cart],
      total: cart.reduce((sum, product) => sum + product.price, 0),
      date: new Date().toLocaleString('ru-RU'),
      status: 'Принят'
    }

    setOrders((previousOrders) => [...previousOrders, newOrder])
    setCart([])
    navigate('/dashboard')
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cart={cart}
            onAddToCart={handleAddToCart}
          />
        }
      />

      <Route
        path="/login"
        element={
          <Login onLogin={handleLogin} />
        }
      />

      <Route
        path="/register"
        element={
          <Register onRegister={handleRegister} />
        }
      />

      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            onRemove={handleRemoveFromCart}
            isLoggedIn={Boolean(user)}
            onCheckout={handleCheckout}
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          user ? (
            <Dashboard
              user={user}
              orders={orders.filter(
                (order) => order.userEmail === user.email
              )}
              onLogout={handleLogout}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
