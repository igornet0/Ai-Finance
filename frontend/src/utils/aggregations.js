// Utilities to aggregate transactions for KPI and charts

function parseMonthKey(isoDate) {
  if (!isoDate) return ''
  const d = new Date(isoDate)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function sumTotals(transactions) {
  let totalIncome = 0
  let totalExpense = 0
  for (const t of transactions || []) {
    const amount = Number(t.amount) || 0
    if (t.type === 'income') totalIncome += amount
    else totalExpense += amount
  }
  return { totalIncome, totalExpense, net: totalIncome - totalExpense }
}

export function getCurrentMonthTotals(transactions) {
  const now = new Date()
  const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  let income = 0
  let expense = 0
  for (const t of transactions || []) {
    if (parseMonthKey(t.date) !== currentKey) continue
    const amount = Number(t.amount) || 0
    if (t.type === 'income') income += amount
    else expense += amount
  }
  return { income, expense, net: income - expense }
}

export function buildMonthlyIncomeExpenseSeries(transactions) {
  const map = new Map()
  for (const t of transactions || []) {
    const key = parseMonthKey(t.date)
    if (!key) continue
    if (!map.has(key)) map.set(key, { income: 0, expense: 0 })
    const entry = map.get(key)
    const amount = Number(t.amount) || 0
    if (t.type === 'income') entry.income += amount
    else entry.expense += amount
  }
  const months = Array.from(map.keys()).sort()
  const income = months.map((m) => map.get(m).income)
  const expense = months.map((m) => map.get(m).expense)
  return { months, income, expense }
}


