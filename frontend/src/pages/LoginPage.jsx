import { useState } from 'react'
import { api, extractError } from '../services/api'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const form = new URLSearchParams()
      form.append('username', email)
      form.append('password', password)
      const { data } = await api.post(`${API_URL}/auth/login`, form, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
      localStorage.setItem('token', data.access_token)
      window.location.href = '/transactions'
    } catch (err) {
      setError(extractError(err) || 'Login failed')
    }
  }

  return (
    <div className="card" style={{ maxWidth: 440, margin: '0 auto' }}>
      <h2>Вход</h2>
      <form onSubmit={onSubmit} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="form-row">
          <label>Эл. почта</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit">Войти</button>
      </form>
    </div>
  )
}


