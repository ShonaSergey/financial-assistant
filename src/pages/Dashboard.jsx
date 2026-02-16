// 📍 ДЕ: src/pages/Dashboard.jsx

import React from 'react'
import { Link } from 'react-router-dom'
import { calculateMetrics } from '../services/calculator'

export default function Dashboard({ investments }) {
  const metrics = calculateMetrics(investments)

  return (
    <div className="dashboard">
      <section className="metrics-grid">
        <MetricCard 
          title="Загальна вартість"
          value={`$${metrics.totalValue.toFixed(2)}`}
          icon="💰"
          color="#667eea"
        />
        
        <MetricCard 
          title="Всього інвестовано"
          value={`$${metrics.totalCost.toFixed(2)}`}
          icon="📊"
          color="#764ba2"
        />
        
        <MetricCard 
          title="Прибуток"
          value={`$${metrics.gain.toFixed(2)}`}
          icon="📈"
          color={metrics.gain >= 0 ? '#27ae60' : '#e74c3c'}
        />
        
        <MetricCard 
          title="ROI"
          value={`${metrics.roi.toFixed(2)}%`}
          icon="🎯"
          color={metrics.roi >= 0 ? '#27ae60' : '#e74c3c'}
        />
      </section>

      <section className="portfolio-overview">
        <h2>📋 Огляд портфеля</h2>
        
        {investments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>Портфель порожній</h3>
            <p>Додайте першу інвестицію, щоб почати</p>
            <Link to="/add-investment" className="btn-primary">
              ➕ Додати інвестицію
            </Link>
          </div>
        ) : (
          <div className="investments-summary">
            <p><strong>Всього інвестицій:</strong> {investments.length}</p>
            <p><strong>Різні активи:</strong> {new Set(investments.map(i => i.symbol)).size}</p>
            <p><strong>Середня вартість:</strong> ${(metrics.totalValue / investments.length).toFixed(2)}</p>
          </div>
        )}
      </section>

      <section className="quick-actions">
        <h2>⚡ Швидкі дії</h2>
        <div className="actions-grid">
          <Link to="/add-investment" className="action-card">
            <div className="action-icon">➕</div>
            <h3>Додати інвестицію</h3>
            <p>Додайте нову позицію до портфеля</p>
          </Link>
          
          <Link to="/portfolio" className="action-card">
            <div className="action-icon">📈</div>
            <h3>Переглянути портфель</h3>
            <p>Див усі інвестиції і деталі</p>
          </Link>
          
          <Link to="/analysis" className="action-card">
            <div className="action-icon">📊</div>
            <h3>Аналіз</h3>
            <p>Графіки і статистика портфеля</p>
          </Link>
          
          <Link to="/dividends" className="action-card">
            <div className="action-icon">💵</div>
            <h3>Дивіденди</h3>
            <p>Монторинг дивідендних виплат</p>
          </Link>
        </div>
      </section>
    </div>
  )
}

// Метрика карта
function MetricCard({ title, value, icon, color }) {
  return (
    <div className="metric-card" style={{ borderTopColor: color }}>
      <div className="metric-icon">{icon}</div>
      <h3 className="metric-title">{title}</h3>
      <p className="metric-value">{value}</p>
    </div>
  )
}
