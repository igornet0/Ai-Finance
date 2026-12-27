import { useEffect, useState } from 'react'
import { api, extractError } from '../services/api'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function authHeader() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export default function LoansPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ principal: '', interest_rate: '', start_date: '', end_date: '', status: 'active' })
  const [error, setError] = useState('')

  async function load() {
    try {
      const { data } = await api.get(`/loans/`)
      setItems(data)
    } catch (err) {
      setError(extractError(err) || 'Failed to load loans')
    }
  }

  async function add(e) {
    e.preventDefault()
    try {
      await api.post(
        `/loans/`,
        { ...form, principal: Number(form.principal), interest_rate: Number(form.interest_rate) },
      )
      setForm({ principal: '', interest_rate: '', start_date: '', end_date: '', status: 'active' })
      load()
    } catch (err) {
      setError(extractError(err) || 'Failed to add loan')
    }
  }

  async function remove(id) {
    try {
      await api.delete(`/loans/${id}`)
      load()
    } catch (err) {
      setError(extractError(err) || 'Failed to delete loan')
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h2>Кредиты</h2>
      <form onSubmit={add} className="card form-grid">
        <div className="form-row">
          <label>Сумма</label>
          <input placeholder="сумма" value={form.principal} onChange={(e) => setForm({ ...form, principal: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Процентная ставка %</label>
          <input placeholder="процентная ставка %" value={form.interest_rate} onChange={(e) => setForm({ ...form, interest_rate: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Дата начала</label>
          <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Дата окончания</label>
          <input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
        </div>
        <div className="form-row">
          <label>Статус</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="active">Активен</option>
            <option value="closed">Закрыт</option>
          </select>
        </div>
        <button className="btn-primary" type="submit" style={{ gridColumn: 'span 6' }}>Добавить</button>
      </form>
      {error && <p className="error">{error}</p>}
      <table className="card">
        <thead>
          <tr>
            <th>ID</th>
            <th>Сумма</th>
            <th>Ставка</th>
            <th>Начало</th>
            <th>Окончание</th>
            <th>Статус</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.principal}</td>
              <td>{l.interest_rate}</td>
              <td>{l.start_date}</td>
              <td>{l.end_date || '-'}</td>
              <td>{l.status}</td>
              <td>
                <button className="btn-danger" onClick={() => remove(l.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


