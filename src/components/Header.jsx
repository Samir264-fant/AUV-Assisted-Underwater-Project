import React from 'react';

export default function Header({ onMenuToggle }) {
  return (
    <header className="header">
      <button className="menu-toggle-btn" onClick={onMenuToggle} aria-label="Toggle Sidebar">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      </button>

      <div className="header-title-container">
        <span className="header-project-badge">Research Project</span>
        <h1 className="header-title" title="An Efficient AUV-Assisted and Dynamic 3D Localization in Underwater Wireless Sensor Networks">
          An Efficient AUV-Assisted and Dynamic 3D Localization in Underwater Wireless Sensor Networks
        </h1>
      </div>

      <div className="header-status">
        <div className="status-indicator">
          <span className="status-dot active"></span>
          <span>Simulation Engine Offline (P1)</span>
        </div>
        <div className="status-indicator" style={{ borderLeft: '1px solid var(--border-glow)', paddingLeft: '20px' }}>
          <span>Telemetry: Ready</span>
        </div>
      </div>
    </header>
  );
}
