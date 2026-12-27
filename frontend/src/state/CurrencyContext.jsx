import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CurrencyContext = createContext(null)

const STORAGE_KEY = 'settings.currency'

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { baseCurrency: 'RUB', usdRate: 100 }
    const parsed = JSON.parse(raw)
    return { baseCurrency: parsed.baseCurrency || 'RUB', usdRate: Number(parsed.usdRate || 100) }
  } catch {
    return { baseCurrency: 'RUB', usdRate: 100 }
  }
}

export function CurrencyProvider({ children }) {
  const [baseCurrency, setBaseCurrency] = useState(loadSettings().baseCurrency)
  const [usdRate, setUsdRate] = useState(loadSettings().usdRate)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ baseCurrency, usdRate }))
  }, [baseCurrency, usdRate])

  const value = useMemo(() => {
    function convert(amount, from, to) {
      const a = Number(amount || 0)
      if (from === to) return a
      // Supported: RUB and USD only. usdRate is RUB per 1 USD
      if (from === 'USD' && to === 'RUB') return a * usdRate
      if (from === 'RUB' && to === 'USD') return a / usdRate
      // Unknown currency: return as-is
      return a
    }

    function format(amount, currency = baseCurrency, maximumFractionDigits = 0) {
      return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits }).format(Number(amount || 0))
    }

    return { baseCurrency, setBaseCurrency, usdRate, setUsdRate, convert, format }
  }, [baseCurrency, usdRate])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}


