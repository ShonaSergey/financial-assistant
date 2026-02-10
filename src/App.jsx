import React, { useState } from 'react'
import './styles/global.css'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <header className="header">
        <h1>💰 Фінансовий помічник</h1>
        <p>Аналіз інвестицій та моніторинг дивідендів</p>
        
        <div className="menu-container">
          <button 
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          
          {menuOpen && (
            <div className="menu-dropdown">
              <a href="#portfolio" className="menu-item">My Portfolio</a>
            </div>
          )}
        </div>
      </header>

      <main className="container">
        <h2>Вітаю</h2>
        <p>Проект успішно запущений! 🚀</p>
      </main>
    </div>
  )
}