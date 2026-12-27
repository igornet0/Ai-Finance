import { useEffect, useMemo, useState } from 'react'
import { api, extractError } from '../services/api'
import KpiCard from '../components/kpi/KpiCard'
import ExpensesPieChart from '../components/charts/ExpensesPieChart'
import IncomeExpenseLineChart from '../components/charts/IncomeExpenseLineChart'
import { sumTotals, getCurrentMonthTotals, buildMonthlyIncomeExpenseSeries } from '../utils/aggregations'

export default function DashboardPage() {
  const [transactions, setTransactions] = useState([])
  const [byCategory, setByCategory] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const t = await api.get(`/transactions/`)
        setTransactions(t.data)
      } catch (err) {
        setError(extractError(err) || 'Failed to load transactions')
      }
      try {
        const cat = await api.get(`/reports/by-category`)
        setByCategory(cat.data.data || [])
      } catch (err) {
        // not critical for first render
        console.error(err)
      }
    }
    load()
  }, [])

  const totalsAllTime = useMemo(() => sumTotals(transactions), [transactions])
  const totalsMonth = useMemo(() => getCurrentMonthTotals(transactions), [transactions])
  const monthlySeries = useMemo(() => buildMonthlyIncomeExpenseSeries(transactions), [transactions])

  return (
    <div>
      <h2>Сводка</h2>
      {error && <p className="error">{error}</p>}
      <section className="grid-4">
        <KpiCard title="Баланс (все время)" value={formatMoney(totalsAllTime.net)} color="#2563eb" />
        <KpiCard title="Доходы (месяц)" value={formatMoney(totalsMonth.income)} color="#10b981" />
        <KpiCard title="Расходы (месяц)" value={formatMoney(totalsMonth.expense)} color="#ef4444" />
        <KpiCard title="Чистый результат (месяц)" value={formatMoney(totalsMonth.net)} color="#7c3aed" />
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Расходы по категориям</h3>
          <ExpensesPieChart byCategory={byCategory} />
        </div>
        <div className="card">
          <h3>Динамика доходов/расходов</h3>
          <IncomeExpenseLineChart months={monthlySeries.months} income={monthlySeries.income} expense={monthlySeries.expense} />
        </div>
      </section>
    </div>
  )
}

function formatMoney(v) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(Number(v || 0))
}


