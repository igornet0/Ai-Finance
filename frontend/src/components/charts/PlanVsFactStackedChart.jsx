import { useEffect, useState } from 'react'
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function PlanVsFactStackedChart({ labels, plan, fact }) {
  const [canvasRef, setCanvasRef] = useState(null)
  useEffect(() => {
    if (!canvasRef) return
    const chart = new Chart(canvasRef, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'План', data: plan, backgroundColor: 'rgba(99,102,241,0.6)', stack: 'stack' },
          { label: 'Факт', data: fact, backgroundColor: 'rgba(239,68,68,0.6)', stack: 'stack' },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { x: { stacked: true }, y: { stacked: true } },
      },
    })
    return () => chart.destroy()
  }, [canvasRef, labels, plan, fact])
  return <div style={{ height: 280 }}><canvas ref={setCanvasRef} /></div>
}


