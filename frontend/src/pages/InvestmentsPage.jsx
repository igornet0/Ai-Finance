import { useMemo, useState } from 'react'
import { getLocalJson, setLocalJson } from '../utils/local'
import PortfolioDonutChart from '../components/charts/PortfolioDonutChart'
import { useCurrency } from '../state/CurrencyContext'

const KEY = 'investments.assets' // [{ id, type, name, quantity, price, currency }]

function nextId(list) { return list.length ? Math.max(...list.map((a) => a.id)) + 1 : 1 }

export default function InvestmentsPage() {
  const [assets, setAssets] = useState(getLocalJson(KEY, []))
  const [form, setForm] = useState({ type: 'stock', name: '', quantity: '', price: '', currency: 'RUB' })
  const { baseCurrency, convert, format } = useCurrency()

  function save(next) { setAssets(next); setLocalJson(KEY, next) }

  function add(e) {
    e.preventDefault()
    const payload = { ...form, id: nextId(assets), quantity: Number(form.quantity || 0), price: Number(form.price || 0) }
    save([...assets, payload])
    setForm({ type: 'stock', name: '', quantity: '', price: '', currency: 'RUB' })
  }

  function remove(id) { save(assets.filter((a) => a.id !== id)) }

  const enriched = useMemo(() => assets.map((a) => ({
    ...a,
    total: a.quantity * a.price,
    totalBase: convert(a.quantity * a.price, a.currency, baseCurrency),
  })), [assets, baseCurrency, convert])

  const byType = useMemo(() => {
    const map = new Map()
    for (const a of enriched) {
      if (!map.has(a.type)) map.set(a.type, 0)
      map.set(a.type, map.get(a.type) + a.totalBase)
    }
    return Array.from(map.entries()).map(([type, total]) => ({ type, total }))
  }, [enriched])

  const portfolioTotal = useMemo(() => enriched.reduce((s, a) => s + a.totalBase, 0), [enriched])

  return (
    <div>
      <h2>Инвестиции и сбережения</h2>
      <form onSubmit={add} className="card form-grid">
        <div className="form-row">
          <label>Тип</label>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="stock">Акции</option>
            <option value="bond">Облигации</option>
            <option value="deposit">Депозит</option>
            <option value="cash">Наличные</option>
          </select>
        </div>
        <div className="form-row">
          <label>Название</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Количество</label>
          <input type="number" step="0.0001" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Цена</label>
          <input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Валюта</label>
          <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
            <option value="RUB">RUB</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <button className="btn-primary" type="submit">Добавить актив</button>
      </form>

      <section className="grid-2">
        <div className="card">
          <h3>Структура портфеля</h3>
          <PortfolioDonutChart byType={byType} />
        </div>
        <div className="card">
          <h3>Итого портфель</h3>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{format(portfolioTotal, baseCurrency)}</div>
        </div>
      </section>

      <table className="card">
        <thead>
          <tr>
            <th>Тип</th>
            <th>Название</th>
            <th>Количество</th>
            <th>Цена</th>
            <th>Валюта</th>
            <th>Итого</th>
            <th>Итого ({baseCurrency})</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {enriched.map((a) => (
            <tr key={a.id}>
              <td>{a.type}</td>
              <td>{a.name}</td>
              <td>{a.quantity}</td>
              <td>{a.price}</td>
              <td>{a.currency}</td>
              <td>{a.total}</td>
              <td>{format(a.totalBase, baseCurrency)}</td>
              <td><button className="btn-danger" onClick={() => remove(a.id)}>Удалить</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


