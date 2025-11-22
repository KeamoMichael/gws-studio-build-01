import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <svg className="star-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 0L12.2451 6.90983H19.5106L13.6327 11.1803L15.8779 18.0902L10 13.8197L4.12215 18.0902L6.36729 11.1803L0.489435 6.90983H7.75486L10 0Z" fill="#2563EB"/>
              <circle cx="5.5" cy="3.5" r="0.8" fill="#60A5FA" opacity="0.9"/>
              <circle cx="14.5" cy="4.5" r="0.6" fill="#60A5FA" opacity="0.7"/>
              <circle cx="7.5" cy="7.5" r="0.5" fill="#93C5FD" opacity="0.8"/>
              <circle cx="12" cy="6" r="0.4" fill="#DBEAFE" opacity="0.9"/>
            </svg>
            <span className="logo-text">Studio</span>
          </div>
        </div>
        
        <button className="new-ui-button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          + New UI
        </button>
        
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10L10 3L17 10M5 10V17H8V13H12V17H15V10" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Home
          </a>
          <a href="#" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H16V16H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 8H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            My history
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="main-header">
          <button className="back-button">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="header-right">
            <div className="toggle-switch">
              <input type="checkbox" id="toggle" defaultChecked />
              <label htmlFor="toggle"></label>
            </div>
            <button className="chevron-button">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="content-center">
          <h1 className="greeting">
            Hello, <span className="greeting-highlight">Creator</span>
          </h1>
          <p className="description">
            I can help you generate React interactions, animations, and responsive layouts.
          </p>
          
          <div className="input-container">
            <select className="style-selector">
              <option>Select Style</option>
            </select>
            
            <textarea 
              className="main-input"
              placeholder="Describe the UI or interaction element you need..."
              rows="1"
            />
            
            <div className="input-actions">
              <button className="input-button left">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 5V15M5 10H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <button className="input-button right">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10L18 2L14 10L18 18L2 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-text">
          Studio is still in beta. Check important info.
        </div>
      </main>
    </div>
  )
}

export default App
