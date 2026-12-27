import { useState } from 'react'
import { api, extractError } from '../services/api'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await api.post(`${API_URL}/auth/register`, { name, email, password })
      window.location.href = '/login'
    } catch (err) {
      setError(extractError(err) || 'Registration failed')
    }
  }

  return (
    <div className="card" style={{ maxWidth: 440, margin: '0 auto' }}>
      <h2>Регистрация</h2>
      <form onSubmit={onSubmit} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="form-row">
          <label>Имя</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Эл. почта</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit">Создать аккаунт</button>
      </form>
    </div>
  )
}


