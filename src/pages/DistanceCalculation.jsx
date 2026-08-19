import React from 'react';

export default function DistanceCalculation() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Distance & Acoustic Propagation</h2>
        <p className="page-description">
          Acoustic ranging models. Compute the distances between the AUV and sensor nodes based on transmission delays and signal fading.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">Acoustic Ranging Solver</h3>
          <p className="placeholder-desc">
            In Phase 2, this module will resolve the signal time-of-flight or signal attenuation variables, translating physical channel attributes into exact mathematical distances.
          </p>
        </div>

        <div className="placeholder-grid">
          {/* Mathematical Formulations */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Ranging Formulations</h4>
            <div className="architecture-box" style={{ marginTop: '16px' }}>
              <div className="arch-step">
                <div className="arch-number">S</div>
                <div className="arch-details">
                  <h4>Sound Speed Stratification (Mackenzie Model)</h4>
                  <div style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '10px',
                    borderRadius: '4px',
                    margin: '8px 0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--accent-cyan)'
                  }}>
                    c(T, S, z) = 1448.96 + 4.591T - 0.053T² + 1.34(S - 35) + 0.016z
                  </div>
                  <p style={{ fontSize: '0.8rem' }}>Computes dynamic sound speeds depending on temperature (T), salinity (S), and depth (z).</p>
                </div>
              </div>
              
              <div className="arch-step" style={{ marginTop: '12px' }}>
                <div className="arch-number">T</div>
                <div className="arch-details">
                  <h4>Time of Arrival (ToA) Ranging</h4>
                  <div style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '10px',
                    borderRadius: '4px',
                    margin: '8px 0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--accent-cyan)'
                  }}>
                    d = c(z) * (t_arrival - t_transmit - t_processing)
                  </div>
                  <p style={{ fontSize: '0.8rem' }}>Derives spatial distance from acoustics travel time, adjusted for temperature/pressure layers.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Model Settings */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Ranging Mode & Profiles</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item">
                <span className="details-label">Measurement Mode</span>
                <span className="details-badge green">Time of Arrival (ToA)</span>
              </div>
              <div className="details-item">
                <span className="details-label">Speed of Sound Profile</span>
                <span className="details-val">Stratified Mackenzie Eq.</span>
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Geometric Spreading Coeff: k = 1.5</span>
                <input type="range" min="1.0" max="2.0" defaultValue="1.5" step="0.1" style={{ width: '100%' }} disabled />
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>1.0 = Cylindrical, 2.0 = Spherical, 1.5 = Practical ocean conditions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
