
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface HeaderProps {
  cartCount: number
}

function Header({ cartCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="w-full bg-black text-white px-6 py-5">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-bold tracking-widest"
          onClick={() => setMenuOpen(false)}
        >
          ROYAL STORE
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-gray-400">
            Главная
          </Link>

          <Link to="/login" className="hover:text-gray-400">
            Вход
          </Link>

          <Link to="/register" className="hover:text-gray-400">
            Регистрация
          </Link>

          <Link to="/cart" className="font-bold hover:text-gray-400">
            Корзина ({cartCount})
          </Link>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
          aria-label="Открыть меню"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-5 mt-6 md:hidden border-t border-gray-700 pt-5">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Главная
          </Link>

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Вход
          </Link>

          <Link to="/register" onClick={() => setMenuOpen(false)}>
            Регистрация
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Корзина ({cartCount})
          </Link>
        </nav>
      )}
    </header>
  )
}

export default Header
