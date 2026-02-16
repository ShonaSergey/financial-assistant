// 📍 ДЕ: src/pages/Analysis.jsx

import React from 'react'
import { calculateMetrics } from '../services/calculator'

export default function Analysis({ investments }) {
  const metrics = calculateMetrics(investments)

  const assetTypes = {}
  investments.forEach(inv => {
    assetTypes[inv.type] = (assetTypes[inv.type] || 0) + (inv.quantity * inv.currentPrice)
  })

  return (
    <div className="analysis-page">
      <h1>📊 Аналіз портфеля</h1>

      {investments.length === 0 ? (
        <div className="empty-state">
          <p>Недостатньо даних для аналізу</p>
        </div>
      ) : (
        <>
          {/* Основні показники */}
          <section className="analysis-section">
            <h2>📈 Основні показники</h2>
            <div className="metrics-detailed">
              <MetricDetail 
                label="Загальна вартість"
                value={`$${metrics.totalValue.toFixed(2)}`}
              />
              <MetricDetail 
                label="Всього інвестовано"
                value={`$${metrics.totalCost.toFixed(2)}`}
              />
              <MetricDetail 
                label="Поточний прибуток"
                value={`$${metrics.gain.toFixed(2)}`}
                className={metrics.gain >= 0 ? 'positive' : 'negative'}
              />
              <MetricDetail 
                label="ROI"
                value={`${metrics.roi.toFixed(2)}%`}
                className={metrics.roi >= 0 ? 'positive' : 'negative'}
              />
              <MetricDetail 
                label="Середня вартість інвестиції"
                value={`$${(metrics.totalValue / investments.length).toFixed(2)}`}
              />
              <MetricDetail 
                label="Всього позицій"
                value={investments.length}
              />
            </div>
          </section>

          {/* Розподіл за типами активів */}
          <section className="analysis-section">
            <h2>🏷️ Розподіл за типами активів</h2>
            <div className="asset-distribution">
              {Object.entries(assetTypes).map(([type, value]) => {
                const percentage = (value / metrics.totalValue * 100).toFixed(1)
                return (
                  <div key={type} className="asset-item">
                    <div className="asset-info">
                      <span className="asset-type">{type}</span>
                      <span className="asset-value">${value.toFixed(2)}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="asset-percent">{percentage}%</span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Топ інвестиції */}
          <section className="analysis-section">
            <h2>🏆 Топ інвестиції</h2>
            <div className="top-investments">
              {investments
                .sort((a, b) => (b.quantity * b.currentPrice) - (a.quantity * a.currentPrice))
                .slice(0, 5)
                .map((inv, idx) => (
                  <div key={inv.id} className="top-item">
                    <span className="rank">#{idx + 1}</span>
                    <span className="symbol">{inv.symbol}</span>
                    <span className="value">${(inv.quantity * inv.currentPrice).toFixed(2)}</span>
                  </div>
                ))}
            </div>
          </section>

          {/* Найбільш прибуткові */}
          <section className="analysis-section">
            <h2>💰 Найбільш прибуткові</h2>
            <div className="profitable-investments">
              {investments
                .map(inv => ({
                  ...inv,
                  gain: (inv.quantity * inv.currentPrice) - (inv.quantity * inv.buyPrice),
                  roi: ((inv.currentPrice - inv.buyPrice) / inv.buyPrice * 100)
                }))
                .sort((a, b) => b.roi - a.roi)
                .slice(0, 5)
                .map((inv, idx) => (
                  <div key={inv.id} className="profitable-item">
                    <span className="rank">#{idx + 1}</span>
                    <span className="symbol">{inv.symbol}</span>
                    <span className={`roi ${inv.roi >= 0 ? 'positive' : 'negative'}`}>
                      {inv.roi.toFixed(2)}%
                    </span>
                  </div>
                ))}
            </div>
          </section>

          {/* Статистика */}
          <section className="analysis-section">
            <h2>📋 Статистика</h2>
            <div className="statistics">
              <StatItem 
                label="Найменша позиція"
                value={`$${Math.min(...investments.map(i => i.quantity * i.currentPrice)).toFixed(2)}`}
              />
              <StatItem 
                label="Найбільша позиція"
                value={`$${Math.max(...investments.map(i => i.quantity * i.currentPrice)).toFixed(2)}`}
              />
              <StatItem 
                label="Середня позиція"
                value={`$${(metrics.totalValue / investments.length).toFixed(2)}`}
              />
              <StatItem 
                label="Найменша ROI"
                value={`${Math.min(...investments.map(i => (i.currentPrice - i.buyPrice) / i.buyPrice * 100)).toFixed(2)}%`}
              />
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function MetricDetail({ label, value, className = '' }) {
  return (
    <div className={`metric-detail ${className}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  )
}

function StatItem({ label, value }) {
  return (
    <div className="stat-item">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  )
}
