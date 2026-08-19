import React from 'react';

export default function LstmGru() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">LSTM / GRU Neural Network</h2>
        <p className="page-description">
          Recurrent Neural Networks to predict the dynamic 3D drift trajectory of sensor nodes driven by underwater ocean currents.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">RNN Predictor Engine</h3>
          <p className="placeholder-desc">
            In Phase 2, this module will execute TensorFlow/ONNX models trained on node mobility patterns to forecast coordinate changes between AUV ping cycles.
          </p>
        </div>

        <div className="placeholder-grid">
          {/* Neural Network hyperparameters */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Model Hyperparameters</h4>
            <div className="details-list" style={{ marginTop: '16px' }}>
              <div className="details-item">
                <span className="details-label">Model Architecture</span>
                <span className="details-badge green">LSTM + Dense</span>
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Lookback Window (Steps): 10 Epochs</span>
                <input type="range" min="3" max="30" defaultValue="10" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Hidden Units (LSTM cells): 64</span>
                <input type="range" min="16" max="256" defaultValue="64" step="16" style={{ width: '100%' }} disabled />
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="details-label">Learning Rate: 0.001</span>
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
                  <option>0.01</option>
                  <option selected>0.001</option>
                  <option>0.0001</option>
                </select>
              </div>
            </div>
          </div>

          {/* Model Rationale */}
          <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
            <h4 className="panel-title">Model Architecture & Purpose</h4>
            <div className="architecture-box" style={{ marginTop: '16px' }}>
              <div className="arch-step">
                <div className="arch-number">I</div>
                <div className="arch-details">
                  <h4>Sequence Modeling</h4>
                  <p>Drift coordinates form temporal sequences. LSTM/GRU cells capture temporal correlations to predict non-linear movement under water turbulence.</p>
                </div>
              </div>
              <div className="arch-step">
                <div className="arch-number">O</div>
                <div className="arch-details">
                  <h4>Input / Output Shape</h4>
                  <p>Input: [Batch, Lookback, 3] (Historical drift velocities). Output: [Batch, 3] (Predicted displacement vector [dx, dy, dz]).</p>
                </div>
              </div>
              <div className="arch-step">
                <div className="arch-number">E</div>
                <div className="arch-details">
                  <h4>Error Correction</h4>
                  <p>RNN outputs feed directly into the localization correction loop to offset coordinate lag during the AUV survey path.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
