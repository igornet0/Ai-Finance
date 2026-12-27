export default function KpiCard({ title, value, subvalue, color = '#2563eb' }) {
  return (
    <div className="card" style={{ borderTop: `4px solid ${color}` }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 12, textTransform: 'uppercase', color: '#6b7280' }}>{title}</div>
        <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
        {subvalue ? <div style={{ fontSize: 12, color: '#6b7280' }}>{subvalue}</div> : null}
      </div>
    </div>
  )
}


