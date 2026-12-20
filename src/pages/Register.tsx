

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { User } from '../types'

interface RegisterProps {
  onRegister: (user: User) => void
}

function Register({ onRegister }: RegisterProps) {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    if (password !== repeatPassword) {
      setError('Пароли не совпадают')
      return
    }

    const user: User = { name, email, password }

    onRegister(user)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Регистрация
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Создай аккаунт Royal Store
        </p>

        <input
          type="text"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border p-3 mb-4"
        />

        <input
          type="email"
          placeholder="Ваш email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Повторите пароль"
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
          required
          className="w-full border p-3 mb-4"
        />

        {error && (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-black text-white py-3 hover:bg-gray-800"
        >
          Создать аккаунт
        </button>

        <p className="text-center text-gray-500 mt-6">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-black font-bold">
            Войти
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register
