import { useEffect, useState } from 'react'
import { api, extractError } from '../services/api'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function authHeader() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export default function TransactionsPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ date: '', amount: '', category: '', description: '', type: 'expense' })
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])

  async function load() {
    try {
      const { data } = await api.get(`/transactions/`)
      setItems(data)
    } catch (err) {
      setError(extractError(err) || 'Failed to load transactions')
    }
  }

  async function loadCategories() {
    try {
      const { data } = await api.get(`/categories/`)
      setCategories(data)
    } catch (err) {
      // do not block page on categories load
      console.error(err)
    }
  }

  async function add(e) {
    e.preventDefault()
    try {
      await api.post(`/transactions/`, { ...form, amount: Number(form.amount) })
      setForm({ date: '', amount: '', category: '', description: '', type: 'expense' })
      load()
    } catch (err) {
      setError(extractError(err) || 'Failed to add transaction')
    }
  }

  async function remove(id) {
    try {
      await api.delete(`/transactions/${id}`)
      load()
    } catch (err) {
      setError(extractError(err) || 'Failed to delete transaction')
    }
  }

  useEffect(() => { load(); loadCategories() }, [])

  useEffect(() => {
    if (categories.length && !form.category) {
      setForm({ ...form, category: categories[0].name })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories])

  return (
    <div>
      <h2>Транзакции</h2>
      <form onSubmit={add} className="card form-grid">
        <div className="form-row">
          <label>Дата</label>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Сумма</label>
          <input placeholder="сумма" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Категория</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
            {!categories.length ? (
              <option value="" disabled>Загрузка категорий...</option>
            ) : (
              <option value="" disabled>Выберите категорию</option>
            )}
            {categories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="form-row" style={{ gridColumn: 'span 2' }}>
          <label>Описание</label>
          <input placeholder="описание" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="form-row">
          <label>Тип</label>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
        </div>
        <button className="btn-primary" type="submit" style={{ gridColumn: 'span 6' }}>Добавить</button>
      </form>
      {error && <p className="error">{error}</p>}
      <table className="card">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Тип</th>
            <th>Сумма</th>
            <th>Категория</th>
            <th>Описание</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.description}</td>
              <td>
                <button className="btn-danger" onClick={() => remove(t.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


