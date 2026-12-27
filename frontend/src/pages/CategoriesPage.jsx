import { useEffect, useMemo, useState } from 'react'
import { api, extractError } from '../services/api'
import { getLocalJson, setLocalJson } from '../utils/local'

const META_KEY = 'categories.meta' // { [name]: { color, icon, targetPercent, kind } }

export default function CategoriesPage() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '' })
  const [meta, setMeta] = useState(getLocalJson(META_KEY, {}))

  async function load() {
    try {
      const { data } = await api.get(`/categories/`)
      setItems(data)
    } catch (err) {
      setError(extractError(err) || 'Failed to load categories')
    }
  }

  useEffect(() => { load() }, [])

  function updateLocal(name, patch) {
    const next = { ...meta, [name]: { ...(meta[name] || {}), ...patch } }
    setMeta(next)
    setLocalJson(META_KEY, next)
  }

  async function add(e) {
    e.preventDefault()
    try {
      await api.post(`/categories/`, { name: form.name })
      setForm({ name: '' })
      load()
    } catch (err) {
      setError(extractError(err) || 'Failed to add category')
    }
  }

  const rows = useMemo(() => items.map((c) => ({ ...c, ...(meta[c.name] || {}) })), [items, meta])

  return (
    <div>
      <h2>Категории</h2>
      <form onSubmit={add} className="card form-grid">
        <div className="form-row">
          <label>Название</label>
          <input value={form.name} onChange={(e) => setForm({ name: e.target.value })} required />
        </div>
        <button className="btn-primary" type="submit">Добавить</button>
      </form>
      {error && <p className="error">{error}</p>}
      <table className="card">
        <thead>
          <tr>
            <th>Название</th>
            <th>Тип</th>
            <th>Цвет</th>
            <th>Иконка</th>
            <th>Целевой %</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>
                <select value={c.kind || 'expense'} onChange={(e) => updateLocal(c.name, { kind: e.target.value })}>
                  <option value="expense">Расход</option>
                  <option value="income">Доход</option>
                </select>
              </td>
              <td><input type="color" value={c.color || '#60a5fa'} onChange={(e) => updateLocal(c.name, { color: e.target.value })} /></td>
              <td><input placeholder="icon" value={c.icon || ''} onChange={(e) => updateLocal(c.name, { icon: e.target.value })} /></td>
              <td><input type="number" min="0" max="100" value={c.targetPercent ?? ''} onChange={(e) => updateLocal(c.name, { targetPercent: Number(e.target.value || 0) })} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


