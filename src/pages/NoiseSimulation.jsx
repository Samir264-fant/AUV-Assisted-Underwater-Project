import React from 'react';

export default function NoiseSimulation() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Ocean Noise Simulation</h2>
        <p className="page-description">
          Inject ambient, environmental, and mechanical noise into the acoustic ranging measurements to test system resilience.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">Acoustic Noise Injector</h3>
          <p className="placeholder-desc">
            In Phase 2, this model will generate synthetic Gaussian and non-Gaussian perturbations, modeling sound speed fluctuations and ocean multi-path signal fades.
          </p>
        </div>

        <div className="placeholder-grid">
          {/* Ambient Noise Options */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Ambient Ocean Noise (Knudsen Spectra)</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Shipping Traffic Level (NL_s): 60 dB</span>
                <input type="range" min="30" max="90" defaultValue="60" step="5" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Wind-Driven Wave Noise (NL_w): 45 dB</span>
                <input type="range" min="20" max="70" defaultValue="45" step="5" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Thermal Noise (NL_t): 20 dB</span>
                <input type="range" min="10" max="40" defaultValue="20" step="5" style={{ width: '100%' }} disabled />
              </div>
            </div>
          </div>

          {/* Environmental Fading Options */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Multipath & Stratification Fading</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Multipath Reflection Paths: 3 Paths</span>
                <input type="range" min="1" max="5" defaultValue="3" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Signal Attenuation (dB/km): 0.15 dB</span>
                <input type="range" min="0.05" max="0.5" defaultValue="0.15" step="0.05" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Acoustic Fading Profile</span>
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
                  <option>Rayleigh Fading (Non-Line-Of-Sight)</option>
                  <option selected>Rician Fading (Line-Of-Sight + Diffuse)</option>
                  <option>Log-Normal Shadowing</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
