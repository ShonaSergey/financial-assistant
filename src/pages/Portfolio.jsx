// 📍 ДЕ: src/pages/Portfolio.jsx

import React, { useState } from 'react'
import { calculateROI, calculateGain } from '../services/calculator'

export default function Portfolio({ investments, onDelete }) {
  const [sortBy, setSortBy] = useState('symbol')

  const sortedInvestments = [...investments].sort((a, b) => {
    switch(sortBy) {
      case 'symbol':
        return a.symbol.localeCompare(b.symbol)
      case 'gain':
        return calculateGain(a) - calculateGain(b)
      case 'roi':
        return calculateROI(a) - calculateROI(b)
      case 'quantity':
        return a.quantity - b.quantity
      default:
        return 0
    }
  })

  return (
    <div className="portfolio-page">
      <h1>📈 Мій портфель</h1>

      {investments.length === 0 ? (
        <div className="empty-state">
          <p>Портфель порожній</p>
        </div>
      ) : (
        <div className="portfolio-controls">
          <label>
            Сортувати за:
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="symbol">Символ</option>
              <option value="quantity">Кількість</option>
              <option value="gain">Прибуток</option>
              <option value="roi">ROI</option>
            </select>
          </label>
        </div>
      )}

      <div className="investments-table">
        <table>
          <thead>
            <tr>
              <th>Символ</th>
              <th>Тип</th>
              <th>Кількість</th>
              <th>Ціна покупки</th>
              <th>Поточна ціна</th>
              <th>Вартість</th>
              <th>Прибуток</th>
              <th>ROI</th>
              <th>Дія</th>
            </tr>
          </thead>
          <tbody>
            {sortedInvestments.map(inv => (
              <InvestmentRow 
                key={inv.id} 
                investment={inv}
                onDelete={() => onDelete(inv.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function InvestmentRow({ investment, onDelete }) {
  const gain = calculateGain(investment)
  const roi = calculateROI(investment)
  const currentValue = investment.quantity * investment.currentPrice
  const totalCost = investment.quantity * investment.buyPrice

  return (
    <tr className="investment-row">
      <td className="symbol">{investment.symbol}</td>
      <td>{investment.type}</td>
      <td>{investment.quantity}</td>
      <td>${investment.buyPrice.toFixed(2)}</td>
      <td>${investment.currentPrice.toFixed(2)}</td>
      <td className="value">${currentValue.toFixed(2)}</td>
      <td className={`gain ${gain >= 0 ? 'positive' : 'negative'}`}>
        ${gain.toFixed(2)}
      </td>
      <td className={`roi ${roi >= 0 ? 'positive' : 'negative'}`}>
        {roi.toFixed(2)}%
      </td>
      <td className="actions">
        <button 
          className="btn-delete"
          onClick={onDelete}
          title="Видалити"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}
