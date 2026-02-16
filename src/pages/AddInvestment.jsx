// 📍 ДЕ: src/pages/AddInvestment.jsx

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const INVESTMENT_TYPES = [
  'ETF',
  'ОВДП',
  'Акція',
  'Бонд',
  'Фонд',
  'Крипто',
  'Інше'
]

export default function AddInvestment({ onAdd }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    symbol: '',
    type: 'ETF',
    quantity: '',
    buyPrice: '',
    buyDate: new Date().toISOString().split('T')[0],
    currency: 'USD',
    notes: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Валідація
    if (!formData.symbol.trim()) {
      setError('Введіть символ активу')
      return
    }
    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      setError('Кількість повинна бути більше 0')
      return
    }
    if (!formData.buyPrice || parseFloat(formData.buyPrice) <= 0) {
      setError('Ціна повинна бути більше 0')
      return
    }

    // Додати інвестицію
    onAdd({
      symbol: formData.symbol.toUpperCase(),
      type: formData.type,
      quantity: parseFloat(formData.quantity),
      buyPrice: parseFloat(formData.buyPrice),
      buyDate: formData.buyDate,
      currency: formData.currency,
      notes: formData.notes
    })

    // Повідомлення про успіх
    alert('✅ Інвестиція додана успішно!')
    
    // Перенаправити на портфель
    navigate('/portfolio')
  }

  return (
    <div className="add-investment-page">
      <h1>➕ Додати нову інвестицію</h1>

      <form onSubmit={handleSubmit} className="investment-form">
        {error && <div className="error-message">⚠️ {error}</div>}

        {/* Символ */}
        <div className="form-group">
          <label htmlFor="symbol">Символ активу *</label>
          <input
            type="text"
            id="symbol"
            name="symbol"
            value={formData.symbol}
            onChange={handleChange}
            placeholder="BND, VTI, GAZP, UA4000230213"
            className="form-input"
          />
          <small>Наприклад: BND, VTI, GAZP для ОВДП напишіть код облігації</small>
        </div>

        {/* Тип */}
        <div className="form-group">
          <label htmlFor="type">Тип активу *</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="form-input"
          >
            {INVESTMENT_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          {/* Кількість */}
          <div className="form-group">
            <label htmlFor="quantity">Кількість *</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              step="0.0001"
              className="form-input"
            />
          </div>

          {/* Ціна покупки */}
          <div className="form-group">
            <label htmlFor="buyPrice">Ціна покупки *</label>
            <input
              type="number"
              id="buyPrice"
              name="buyPrice"
              value={formData.buyPrice}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          {/* Дата покупки */}
          <div className="form-group">
            <label htmlFor="buyDate">Дата покупки *</label>
            <input
              type="date"
              id="buyDate"
              name="buyDate"
              value={formData.buyDate}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          {/* Валюта */}
          <div className="form-group">
            <label htmlFor="currency">Валюта</label>
            <select
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="form-input"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="UAH">UAH (₴)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>

        {/* Примітки */}
        <div className="form-group">
          <label htmlFor="notes">Примітки</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Довільні примітки про цю інвестицію"
            rows="3"
            className="form-input"
          />
        </div>

        {/* Кнопки */}
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            ✅ Додати інвестицію
          </button>
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/portfolio')}
          >
            ❌ Скасувати
          </button>
        </div>

        {/* Приклад */}
        <div className="form-example">
          <h3>💡 Приклади:</h3>
          <ul>
            <li><strong>ETF:</strong> BND, VTI, VEA @ $74.24 (кількість: 7)</li>
            <li><strong>ОВДП:</strong> UA4000230213 @ 1077.31 (кількість: 18)</li>
            <li><strong>Акція:</strong> AAPL @ 150.00 (кількість: 10)</li>
          </ul>
        </div>
      </form>
    </div>
  )
}
