import { useEffect, useMemo, useState } from 'react'
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js'

Chart.register(ArcElement, Tooltip, Legend)

export default function ExpensesPieChart({ byCategory }) {
  const [canvasRef, setCanvasRef] = useState(null)

  const { labels, data } = useMemo(() => {
    return {
      labels: byCategory.map((d) => d.category),
      data: byCategory.map((d) => d.total),
    }
  }, [byCategory])

  useEffect(() => {
    if (!canvasRef) return
    const chart = new Chart(canvasRef, {
      type: 'pie',
      data: {
        labels,
        datasets: [{
          label: 'Расходы по категориям',
          data,
          backgroundColor: [
            '#60a5fa', '#f87171', '#34d399', '#fbbf24', '#a78bfa', '#f472b6', '#10b981', '#ef4444'
          ],
        }],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
    return () => chart.destroy()
  }, [canvasRef, labels, data])

  return <div style={{ height: 280 }}><canvas ref={setCanvasRef} /></div>
}


