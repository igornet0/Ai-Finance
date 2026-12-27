import { useEffect, useState } from 'react'
import { api, extractError } from '../services/api'
import { Chart, ArcElement, BarElement, BarController, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import PlanVsFactStackedChart from '../components/charts/PlanVsFactStackedChart'
import { getLocalJson } from '../utils/local'
import { api, extractError } from '../services/api'

Chart.register(ArcElement, BarElement, BarController, CategoryScale, LinearScale, Tooltip, Legend)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function authHeader() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export default function ReportsPage() {
  const [byCategory, setByCategory] = useState([])
  const [monthly, setMonthly] = useState([])
  const [planData, setPlanData] = useState({ labels: [], plan: [], fact: [] })

  useEffect(() => {
    async function load() {
      try {
        const cat = await api.get(`/reports/by-category`)
        const catData = cat.data.data
        setByCategory(catData)
        const mon = await api.get(`/reports/monthly`)
        setMonthly(mon.data.data)
        // Plan vs Fact using local category targetPercent
        const meta = getLocalJson('categories.meta', {})
        const labels = Object.keys(meta)
        if (labels.length) {
          // total income to compute plan = income * target%
          const tx = await api.get(`/transactions/`)
          const income = tx.data.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0)
          const plan = labels.map((name) => ((meta[name]?.targetPercent || 0) / 100) * income)
          const factMap = new Map(catData.map((d) => [d.category, Number(d.total || 0)]))
          const fact = labels.map((name) => factMap.get(name) || 0)
          setPlanData({ labels, plan, fact })
        } else {
          setPlanData({ labels: [], plan: [], fact: [] })
        }
      } catch (err) {
        console.error(extractError(err))
      }
    }
    load()
  }, [])

  return (
    <div>
      <h2>Отчёты</h2>
      <section className="card">
        <h3>По категориям</h3>
        <BarChart
          labels={byCategory.map((d) => d.category)}
          data={byCategory.map((d) => d.total)}
        />
      </section>
      <section className="card">
        <h3>Помесячный итог</h3>
        <BarChart
          labels={monthly.map((d) => d.month)}
          data={monthly.map((d) => d.net)}
        />
      </section>
      <section className="card">
        <h3>План vs Факт (по категориям)</h3>
        <PlanVsFactStackedChart labels={planData.labels} plan={planData.plan} fact={planData.fact} />
      </section>
    </div>
  )
}

function BarChart({ labels, data }) {
  const [canvasRef, setCanvasRef] = useState(null)

  useEffect(() => {
    if (!canvasRef) return
    const chart = new Chart(canvasRef, {
      type: 'bar',
      data: {
        labels,
        datasets: [{ label: 'Сумма', data, backgroundColor: 'rgba(54, 162, 235, 0.5)' }],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
    return () => chart.destroy()
  }, [canvasRef, labels, data])

  return <div style={{ height: 300 }}><canvas ref={setCanvasRef} /></div>
}


