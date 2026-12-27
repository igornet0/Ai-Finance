import { useEffect, useMemo, useState } from 'react'
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js'

Chart.register(ArcElement, Tooltip, Legend)

export default function PortfolioDonutChart({ byType }) {
  const [canvasRef, setCanvasRef] = useState(null)
  const { labels, data } = useMemo(() => {
    return { labels: byType.map((d) => d.type), data: byType.map((d) => d.total) }
  }, [byType])

  useEffect(() => {
    if (!canvasRef) return
    const chart = new Chart(canvasRef, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          label: 'Портфель',
          data,
          backgroundColor: ['#60a5fa', '#34d399', '#f59e0b', '#a78bfa', '#f472b6', '#ef4444'],
        }],
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '60%' },
    })
    return () => chart.destroy()
  }, [canvasRef, labels, data])

  return <div style={{ height: 280 }}><canvas ref={setCanvasRef} /></div>
}


