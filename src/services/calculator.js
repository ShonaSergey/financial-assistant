// 📍 ДЕ: src/services/calculator.js

// Розрахунок прибутку для однієї інвестиції
export function calculateGain(investment) {
  const currentValue = investment.quantity * investment.currentPrice
  const costValue = investment.quantity * investment.buyPrice
  return currentValue - costValue
}

// Розрахунок ROI (Return on Investment) для однієї інвестиції
export function calculateROI(investment) {
  const gain = calculateGain(investment)
  const costValue = investment.quantity * investment.buyPrice
  
  if (costValue === 0) return 0
  return (gain / costValue) * 100
}

// Розрахунок всіх метрик для портфеля
export function calculateMetrics(investments) {
  if (!investments || investments.length === 0) {
    return {
      totalValue: 0,
      totalCost: 0,
      gain: 0,
      roi: 0,
      numberOfAssets: 0
    }
  }

  let totalValue = 0
  let totalCost = 0

  investments.forEach(inv => {
    totalValue += inv.quantity * inv.currentPrice
    totalCost += inv.quantity * inv.buyPrice
  })

  const gain = totalValue - totalCost
  const roi = totalCost === 0 ? 0 : (gain / totalCost) * 100

  return {
    totalValue,
    totalCost,
    gain,
    roi,
    numberOfAssets: investments.length
  }
}

// Розрахунок доходу від дивідендів
export function calculateDividendYield(investment, annualDividend) {
  const investmentValue = investment.quantity * investment.buyPrice
  if (investmentValue === 0) return 0
  return (annualDividend / investmentValue) * 100
}

// Розрахунок середної ціни покупки
export function calculateAverageBuyPrice(investments, symbol) {
  const relevant = investments.filter(i => i.symbol === symbol)
  
  if (relevant.length === 0) return 0
  
  const totalQuantity = relevant.reduce((sum, i) => sum + i.quantity, 0)
  const totalCost = relevant.reduce((sum, i) => sum + (i.quantity * i.buyPrice), 0)
  
  return totalCost / totalQuantity
}

// Розрахунок дати break-even (коли вийдеш в плюс)
export function calculateBreakEvenDate(investment, dailyGainPercentage = 0.1) {
  const roi = calculateROI(investment)
  
  if (roi >= 0) return new Date() // Уже в плюсі
  if (dailyGainPercentage <= 0) return null // Неможливо
  
  const daysNeeded = Math.abs(roi) / dailyGainPercentage
  const breakEvenDate = new Date()
  breakEvenDate.setDate(breakEvenDate.getDate() + daysNeeded)
  
  return breakEvenDate
}
