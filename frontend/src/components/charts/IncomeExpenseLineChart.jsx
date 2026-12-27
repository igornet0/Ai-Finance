import { useEffect, useState } from 'react'
import { Chart, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'

Chart.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function IncomeExpenseLineChart({ months, income, expense }) {
  const [canvasRef, setCanvasRef] = useState(null)

  useEffect(() => {
    if (!canvasRef) return
    const chart = new Chart(canvasRef, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Доход', data: income, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)', tension: 0.25 },
          { label: 'Расход', data: expense, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.2)', tension: 0.25 },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
    return () => chart.destroy()
  }, [canvasRef, months, income, expense])

  return <div style={{ height: 280 }}><canvas ref={setCanvasRef} /></div>
}


