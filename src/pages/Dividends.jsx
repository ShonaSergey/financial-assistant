// 📍 ДЕ: src/pages/Dividends.jsx

import React, { useState } from 'react'

export default function Dividends({ investments }) {
  const [dividends, setDividends] = useState(
    JSON.parse(localStorage.getItem('dividends') || '[]')
  )
  const [newDividend, setNewDividend] = useState({
    symbol: '',
    amount: '',
    paymentDate: '',
    notes: ''
  })

  const handleAddDividend = (e) => {
    e.preventDefault()
    
    if (!newDividend.symbol || !newDividend.amount || !newDividend.paymentDate) {
      alert('Заповніть усі поля')
      return
    }

    const dividend = {
      id: Date.now(),
      symbol: newDividend.symbol.toUpperCase(),
      amount: parseFloat(newDividend.amount),
      paymentDate: newDividend.paymentDate,
      notes: newDividend.notes,
      createdAt: new Date().toISOString()
    }

    const updated = [...dividends, dividend]
    setDividends(updated)
    localStorage.setItem('dividends', JSON.stringify(updated))

    setNewDividend({
      symbol: '',
      amount: '',
      paymentDate: '',
      notes: ''
    })

    alert('✅ Дивідент додано!')
  }

  const handleDeleteDividend = (id) => {
    const updated = dividends.filter(d => d.id !== id)
    setDividends(updated)
    localStorage.setItem('dividends', JSON.stringify(updated))
  }

  const totalDividends = dividends.reduce((sum, d) => sum + d.amount, 0)
  const upcomingDividends = dividends.filter(d => new Date(d.paymentDate) >= new Date())
  const pastDividends = dividends.filter(d => new Date(d.paymentDate) < new Date())

  return (
    <div className="dividends-page">
      <h1>💵 Моніторинг дивідендів</h1>

      {/* Статистика */}
      <section className="dividend-stats">
        <StatBox 
          title="Всього дивідендів"
          value={`$${totalDividends.toFixed(2)}`}
          icon="💰"
        />
        <StatBox 
          title="Майбутні виплати"
          value={upcomingDividends.length}
          icon="📅"
        />
        <StatBox 
          title="Отримано"
          value={pastDividends.length}
          icon="✅"
        />
        <StatBox 
          title="Середня виплата"
          value={`$${(totalDividends / (dividends.length || 1)).toFixed(2)}`}
          icon="📊"
        />
      </section>

      {/* Форма додавання */}
      <section className="add-dividend-section">
        <h2>➕ Додати дивідент</h2>
        <form onSubmit={handleAddDividend} className="dividend-form">
          <div className="form-row">
            <div className="form-group">
              <label>Символ активу</label>
              <input
                type="text"
                value={newDividend.symbol}
                onChange={(e) => setNewDividend({...newDividend, symbol: e.target.value})}
                placeholder="BND, VTI, GAZP"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Сума дивіденду</label>
              <input
                type="number"
                value={newDividend.amount}
                onChange={(e) => setNewDividend({...newDividend, amount: e.target.value})}
                placeholder="0.00"
                step="0.01"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Дата виплати</label>
              <input
                type="date"
                value={newDividend.paymentDate}
                onChange={(e) => setNewDividend({...newDividend, paymentDate: e.target.value})}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>&nbsp;</label>
              <button type="submit" className="btn-primary">
                ✅ Додати
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Примітки</label>
            <textarea
              value={newDividend.notes}
              onChange={(e) => setNewDividend({...newDividend, notes: e.target.value})}
              placeholder="Довільні примітки"
              rows="2"
              className="form-input"
            />
          </div>
        </form>
      </section>

      {/* Список дивідендів */}
      {dividends.length === 0 ? (
        <div className="empty-state">
          <p>Немає дивідендів</p>
        </div>
      ) : (
        <>
          {/* Майбутні */}
          {upcomingDividends.length > 0 && (
            <section className="dividends-section">
              <h2>📅 Майбутні виплати ({upcomingDividends.length})</h2>
              <div className="dividends-list">
                {upcomingDividends
                  .sort((a, b) => new Date(a.paymentDate) - new Date(b.paymentDate))
                  .map(div => (
                    <DividendCard 
                      key={div.id} 
                      dividend={div}
                      onDelete={() => handleDeleteDividend(div.id)}
                      isUpcoming={true}
                    />
                  ))}
              </div>
            </section>
          )}

          {/* Отримані */}
          {pastDividends.length > 0 && (
            <section className="dividends-section">
              <h2>✅ Отримані виплати ({pastDividends.length})</h2>
              <div className="dividends-list">
                {pastDividends
                  .sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate))
                  .map(div => (
                    <DividendCard 
                      key={div.id} 
                      dividend={div}
                      onDelete={() => handleDeleteDividend(div.id)}
                      isUpcoming={false}
                    />
                  ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

function StatBox({ title, value, icon }) {
  return (
    <div className="stat-box">
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  )
}

function DividendCard({ dividend, onDelete, isUpcoming }) {
  const date = new Date(dividend.paymentDate)
  const daysUntil = Math.ceil((date - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <div className="dividend-card">
      <div className="dividend-header">
        <h3>{dividend.symbol}</h3>
        <span className={`status ${isUpcoming ? 'upcoming' : 'paid'}`}>
          {isUpcoming ? `За ${daysUntil} днів` : 'Отримано'}
        </span>
      </div>

      <div className="dividend-body">
        <div className="amount">${dividend.amount.toFixed(2)}</div>
        <div className="date">{new Date(dividend.paymentDate).toLocaleDateString('uk-UA')}</div>
        {dividend.notes && <div className="notes">{dividend.notes}</div>}
      </div>

      <div className="dividend-footer">
        <button 
          className="btn-delete"
          onClick={onDelete}
          title="Видалити"
        >
          🗑️ Видалити
        </button>
      </div>
    </div>
  )
}
