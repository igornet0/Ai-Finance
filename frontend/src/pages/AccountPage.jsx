import { useEffect, useState } from 'react'
import { api, extractError } from '../services/api'

export default function AccountPage() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    try {
      const { data } = await api.get('/users/me')
      setUser(data)
    } catch (err) {
      setError(extractError(err) || 'Не удалось загрузить профиль')
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="card" style={{ maxWidth: 640 }}>
      <h2>Личный кабинет</h2>
      {error && <p className="error">{error}</p>}
      {!user ? (
        <p>Загрузка...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
            {user.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div><strong>Имя:</strong> {user.name}</div>
            <div><strong>Email:</strong> {user.email}</div>
            <div><strong>ID:</strong> {user.id}</div>
          </div>
        </div>
      )}
    </div>
  )
}


