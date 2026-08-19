import React from 'react';

export default function PathPlanning() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">AUV Path Planning</h2>
        <p className="page-description">
          Define the movement trajectory of the mobile anchor (AUV) to maximize WSN coverage and localization accuracy.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">3D Trajectory Generator</h3>
          <p className="placeholder-desc">
            In Phase 2, this component will calculate waypoint paths and generate real-time steering vectors to navigate the AUV through the network.
          </p>
        </div>

        <div className="placeholder-grid">
          {/* Path Selections Mockup */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Trajectory Configuration</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item" style={{ cursor: 'not-allowed' }}>
                <span className="details-label">Lawnmower (2D Grid + Step Depth)</span>
                <span className="details-badge orange">Default</span>
              </div>
              <div className="details-item" style={{ cursor: 'not-allowed', opacity: 0.7 }}>
                <span className="details-label">Cubic Spiral (3D Helical Scan)</span>
                <span className="details-badge green">Optimized</span>
              </div>
              <div className="details-item" style={{ cursor: 'not-allowed', opacity: 0.7 }}>
                <span className="details-label">Adaptive Path (Reinforcement Learning)</span>
                <span className="details-badge orange">Experimental</span>
              </div>
            </div>

            <div className="details-list" style={{ marginTop: '20px' }}>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Step Size (Grid Width): 150m</span>
                <input type="range" min="50" max="300" defaultValue="150" step="10" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Scanning Subdivisions: 4 Layers</span>
                <input type="range" min="1" max="10" defaultValue="4" style={{ width: '100%' }} disabled />
              </div>
            </div>
          </div>

          {/* Path Graphics Mockup */}
          <div className="glass-panel interactive-mockup" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title" style={{ width: '100%' }}>3D Projection Preview</h4>
            <div style={{
              width: '150px',
              height: '150px',
              border: '1px solid rgba(0, 245, 255, 0.2)',
              borderRadius: '8px',
              position: 'relative',
              marginTop: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Helical Spiral mockup path in CSS */}
              <div style={{
                position: 'absolute',
                width: '110px',
                height: '110px',
                border: '2px dashed rgba(0, 245, 255, 0.4)',
                borderRadius: '50%',
                animation: 'sonar-sweep 12s linear infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                width: '70px',
                height: '70px',
                border: '2px dashed rgba(0, 245, 255, 0.3)',
                borderRadius: '50%',
                animation: 'sonar-sweep 8s linear infinite reverse'
              }}></div>
              <div style={{
                position: 'absolute',
                width: '30px',
                height: '30px',
                border: '2px dashed rgba(0, 245, 255, 0.2)',
                borderRadius: '50%',
                animation: 'sonar-sweep 4s linear infinite'
              }}></div>
              <div className="sonar-target" style={{ position: 'relative', transform: 'translate(40px, -40px)' }}></div>
            </div>
            <span className="mockup-status-text">Path Preview: Cubic Spiral Mode</span>
          </div>
        </div>
      </div>
    </div>
  );
}
