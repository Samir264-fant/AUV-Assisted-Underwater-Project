import React from 'react';

export default function SensorDeployment() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Sensor Deployment</h2>
        <p className="page-description">
          Configure the spatial deployment of Underwater Wireless Sensor Nodes, including surface anchors, bottom anchors, and drifting sensors.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">3D WSN Grid Deployer</h3>
          <p className="placeholder-desc">
            In Phase 2, this module will execute 3D point cloud generation algorithms (uniform, normal, or cluster distribution) inside the coordinate boundaries.
          </p>
        </div>

        <div className="placeholder-grid">
          {/* Node Density Mockup */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Deployment Settings</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Total Node Count: 100 Nodes</span>
                <input type="range" min="10" max="500" defaultValue="100" step="10" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Anchor Node Ratio: 15%</span>
                <input type="range" min="5" max="50" defaultValue="15" step="5" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Distribution Pattern</span>
                <select style={{
                  width: '100%',
                  background: 'var(--bg-abyss)',
                  border: '1px solid var(--border-glow)',
                  color: 'var(--text-primary)',
                  padding: '8px',
                  borderRadius: '4px',
                  outline: 'none',
                  cursor: 'not-allowed'
                }} disabled>
                  <option>Random 3D Scatter (Poisson Process)</option>
                  <option>Layered Stratification</option>
                  <option>Clustered Topography (Sea-bed mounts)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Environmental Drift Settings Mockup */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Node Dynamics (Drift model)</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Ocean Current Max Speed: 0.8 m/s</span>
                <input type="range" min="0" max="3" defaultValue="0.8" step="0.1" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Drift Angular Variance: ±15°</span>
                <input type="range" min="0" max="60" defaultValue="15" step="5" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Buoyancy / Depth Shift: 0.1 m/min</span>
                <input type="range" min="0" max="1" defaultValue="0.1" step="0.05" style={{ width: '100%' }} disabled />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
