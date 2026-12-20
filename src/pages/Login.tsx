
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

interface LoginProps {
  onLogin: (email: string, password: string) => boolean
}

function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const success = onLogin(email, password)

    if (success) {
      navigate('/dashboard')
    } else {
      setError('Неправильный email или пароль')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Вход в аккаунт
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Добро пожаловать в Royal Store
        </p>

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
          placeholder="Ваш пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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
          Войти
        </button>

        <p className="text-center text-gray-500 mt-6">
          Нет аккаунта?{' '}
          <Link to="/register" className="text-black font-bold">
            Зарегистрироваться
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Login
