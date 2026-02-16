import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './styles/global.css'

// Компоненти (будуть створені далі)
import Dashboard from './pages/Dashboard'
import Portfolio from './pages/Portfolio'
import AddInvestment from './pages/AddInvestment'
import Analysis from './pages/Analysis'
import Dividends from './pages/Dividends'

export default function App() {
  const [investments, setInvestments] = useState([])
  const [portfolio, setPortfolio] = useState({
    name: 'Мій портфель',
    totalValue: 0,
    totalCost: 0
  })

  // Завантажити дані з localStorage при запуску
  useEffect(() => {
    const saved = localStorage.getItem('investments')
    if (saved) {
      setInvestments(JSON.parse(saved))
    }
  }, [])

  // Додати нову інвестицію
  const handleAddInvestment = (investment) => {
    const newInvestment = {
      ...investment,
      id: Date.now(),
      currentPrice: parseFloat(investment.buyPrice),
      createdAt: new Date().toISOString()
    }
    
    const updated = [...investments, newInvestment]
    setInvestments(updated)
    localStorage.setItem('investments', JSON.stringify(updated))
  }

  // Видалити інвестицію
  const handleDeleteInvestment = (id) => {
    const updated = investments.filter(inv => inv.id !== id)
    setInvestments(updated)
    localStorage.setItem('investments', JSON.stringify(updated))
  }

  return (
    <Router>
      <div className="app">
        <Header />
        <Navigation />
        
        <main className="container">
          <Routes>
            <Route 
              path="/" 
              element={<Dashboard investments={investments} />} 
            />
            <Route 
              path="/dashboard" 
              element={<Dashboard investments={investments} />} 
            />
            <Route 
              path="/portfolio" 
              element={<Portfolio investments={investments} onDelete={handleDeleteInvestment} />} 
            />
            <Route 
              path="/add-investment" 
              element={<AddInvestment onAdd={handleAddInvestment} />} 
            />
            <Route 
              path="/analysis" 
              element={<Analysis investments={investments} />} 
            />
            <Route 
              path="/dividends" 
              element={<Dividends investments={investments} />} 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

// Header компонент
function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>💰 Фінансовий помічник</h1>
        <p>Аналіз інвестицій та моніторинг дивідендів</p>
      </div>
    </header>
  )
}

// Navigation компонент
function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          💰 Financial Assistant
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">
              📊 Дешборд
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/portfolio" className="nav-link">
              📈 Портфель
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/add-investment" className="nav-link">
              ➕ Додати
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/analysis" className="nav-link">
              📉 Аналіз
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/dividends" className="nav-link">
              💵 Дивіденди
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

// Footer компонент
function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Financial Assistant. All rights reserved.</p>
      <p>Розроблено для аналізу інвестицій та ОВДП</p>
    </footer>
  )
}