import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'

import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import TransactionsPage from './pages/TransactionsPage.jsx'
import LoansPage from './pages/LoansPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import CategoriesPage from './pages/CategoriesPage.jsx'
import InvestmentsPage from './pages/InvestmentsPage.jsx'
import logo from './assets/logo.png'
import { CurrencyProvider } from './state/CurrencyContext.jsx'
import CurrencySwitcher from './components/controls/CurrencySwitcher.jsx'

function App() {
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem('token'))

  useEffect(() => {
    const onStorage = () => setIsAuthed(!!localStorage.getItem('token'))
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function logout() {
    localStorage.removeItem('token') 
    setIsAuthed(false)
    window.location.href = '/login'
  }

  function Protected({ children }) {
    if (!isAuthed) return <Navigate to="/login" replace />
    return children
  }
  return (
    <BrowserRouter>
      <CurrencyProvider>
      <div className="layout">
        <nav className="nav">
          <Link to="/" className="brand">
            <img src={logo} alt="Ai Finance" className="logo" />
            <span>Ai Finance</span>
          </Link>
          <CurrencySwitcher />
          <Link to="/dashboard">Сводка</Link>
          <Link to="/transactions">Транзакции</Link>
          <Link to="/loans">Кредиты</Link>
          <Link to="/categories">Категории</Link>
          <Link to="/investments">Инвестиции</Link>
          <Link to="/reports">Отчёты</Link>
          <span style={{ flex: 1 }} />
          {!isAuthed ? (
            <>
              <Link to="/login">Войти</Link>
              <Link to="/register">Регистрация</Link>
            </>
          ) : (
            <>
              <Link to="/account">Аккаунт</Link>
              <button onClick={logout}>Выйти</button>
            </>
          )}
        </nav>
        <main className="main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
            <Route path="/transactions" element={<Protected><TransactionsPage /></Protected>} />
            <Route path="/loans" element={<Protected><LoansPage /></Protected>} />
            <Route path="/categories" element={<Protected><CategoriesPage /></Protected>} />
            <Route path="/investments" element={<Protected><InvestmentsPage /></Protected>} />
            <Route path="/reports" element={<Protected><ReportsPage /></Protected>} />
            <Route path="/account" element={<Protected><AccountPage /></Protected>} />
            <Route path="/settings" element={<Protected><SettingsPage /></Protected>} />
          </Routes>
        </main>
      </div>
      </CurrencyProvider>
    </BrowserRouter>
  )
}

export default App
