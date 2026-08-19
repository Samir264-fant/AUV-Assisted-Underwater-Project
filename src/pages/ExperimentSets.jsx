import React from 'react';

const experiments = [
  { id: 'exp-1', name: 'Shallow Water Dynamic', nodes: 50, depth: '100m', noise: 'Moderate Rician', status: 'Ready' },
  { id: 'exp-2', name: 'Deep Ocean WSN Cluster', nodes: 150, depth: '500m', noise: 'Low Rayleigh', status: 'Ready' },
  { id: 'exp-3', name: 'Turbulent Coastal Current', nodes: 80, depth: '150m', noise: 'High Multipath', status: 'Ready' },
  { id: 'exp-4', name: 'Low-density Sparse Grid', nodes: 30, depth: '300m', noise: 'Gaussian White', status: 'Ready' },
];

export default function ExperimentSets() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Experiment Sets</h2>
        <p className="page-description">
          Select, load, and run preset experiment configurations with standardized variables to benchmark localization accuracy.
        </p>
      </div>

      <div className="glass-panel placeholder-card">
        <div className="placeholder-header">
          <span className="placeholder-badge">Phase 2 Implementation</span>
          <h3 className="placeholder-title">Simulation Preset Benchmarks</h3>
          <p className="placeholder-desc">
            In Phase 2, selecting a preset will automatically pre-populate nodes, planning trajectories, and neural model layers to run tests.
          </p>
        </div>

        <div className="glass-panel" style={{ borderStyle: 'dashed' }}>
          <h4 className="panel-title" style={{ marginBottom: '16px' }}>Available Presets</h4>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.9rem'
            }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glow)' }}>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Experiment Preset</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Nodes</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Depth</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Noise Model</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {experiments.map((exp) => (
                  <tr key={exp.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '12px 8px', fontWeight: '500' }}>{exp.name}</td>
                    <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)' }}>{exp.nodes}</td>
                    <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)' }}>{exp.depth}</td>
                    <td style={{ padding: '12px 8px', color: 'var(--accent-blue)' }}>{exp.noise}</td>
                    <td style={{ padding: '12px 8px' }}>
                      <button style={{
                        background: 'rgba(0, 245, 255, 0.1)',
                        border: '1px solid var(--border-glow)',
                        color: 'var(--accent-cyan)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        cursor: 'not-allowed',
                        fontSize: '0.8rem'
                      }} disabled>Load Preset</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
