import { useCurrency } from '../../state/CurrencyContext'

export default function CurrencySwitcher() {
  const { baseCurrency, setBaseCurrency, usdRate, setUsdRate } = useCurrency()
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <select value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)}>
        <option value="RUB">RUB</option>
        <option value="USD">USD</option>
      </select>
      <label style={{ fontSize: 12, opacity: 0.8 }}>Курс USD</label>
      <input
        style={{ width: 90 }}
        type="number"
        step="0.01"
        value={usdRate}
        onChange={(e) => setUsdRate(Number(e.target.value || 0))}
      />
    </div>
  )
}


