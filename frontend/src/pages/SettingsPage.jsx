import { useCurrency } from '../state/CurrencyContext'

export default function SettingsPage() {
  const { baseCurrency, setBaseCurrency, usdRate, setUsdRate } = useCurrency()
  return (
    <div>
      <h2>Настройки</h2>
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
        <div className="form-row">
          <label>Базовая валюта</label>
          <select value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)}>
            <option value="RUB">RUB</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <div className="form-row">
          <label>Курс USD (RUB за 1 USD)</label>
          <input type="number" step="0.01" value={usdRate} onChange={(e) => setUsdRate(Number(e.target.value || 0))} />
        </div>
      </section>
    </div>
  )
}


