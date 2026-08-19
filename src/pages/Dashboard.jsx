import React from 'react';
import MetricCard from '../components/MetricCard';

export default function Dashboard() {
  // SVG Icons for cards
  const icons = {
    auv: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20" />
      </svg>
    ),
    sensors: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="2" />
        <path d="M16.2 7.8a6 6 0 0 1 0 8.5m3.5-12a11 11 0 0 1 0 15.6M7.8 16.2a6 6 0 0 1 0-8.5m-3.5 12a11 11 0 0 1 0-15.6" />
      </svg>
    ),
    path: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h18M3 6h18M3 18h18" />
        <circle cx="5" cy="6" r="1.5" fill="currentColor" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <circle cx="19" cy="18" r="1.5" fill="currentColor" />
      </svg>
    ),
    experiment: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 18H8M12 2v12m0 0l-4-4m4 4l4-4" />
        <path d="M20 21H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z" />
      </svg>
    ),
    localization: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Research Project Dashboard</h2>
        <p className="page-description">
          An Efficient AUV-Assisted and Dynamic 3D Localization system in Underwater Wireless Sensor Networks (UWSNs).
          This interface provides control and real-time visualization of the localized coordinates of WSN nodes aided by an Autonomous Underwater Vehicle (AUV).
        </p>
      </div>

      {/* Metrics Row */}
      <div className="metrics-grid">
        <MetricCard 
          label="AUV Status" 
          value="Ready (P1)" 
          subtext="Telemetry Connection Active" 
          icon={icons.auv}
          trend="up"
        />
        <MetricCard 
          label="Number of Sensors" 
          value="0 Nodes" 
          subtext="Awaiting Deployment" 
          icon={icons.sensors}
          trend="pending"
        />
        <MetricCard 
          label="Current Path" 
          value="None" 
          subtext="Configure Trajectory pattern" 
          icon={icons.path}
        />
        <MetricCard 
          label="Current Experiment" 
          value="Not Set" 
          subtext="Select preset config" 
          icon={icons.experiment}
        />
        <MetricCard 
          label="Localization Status" 
          value="Inactive" 
          subtext="Simulation not started" 
          icon={icons.localization}
        />
      </div>

      {/* Main Info Split Panel */}
      <div className="dashboard-grid">
        {/* Sonar / Map Area */}
        <div className="glass-panel system-diagram-panel">
          <h3 className="panel-title">
            <span>Dynamic Sonar Field Visualization</span>
            <span style={{ fontSize: '0.75rem', fontStyle: 'italic', color: 'var(--accent-cyan)' }}>Simulated Map Preview</span>
          </h3>
          <div className="flow-diagram-container">
            <div className="sonar-grid-effect">
              <div className="sonar-line"></div>
              {/* Mock targets */}
              <div className="sonar-target" style={{ top: '30%', left: '40%' }}></div>
              <div className="sonar-target" style={{ top: '70%', left: '75%', backgroundColor: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></div>
              <div className="sonar-target" style={{ top: '25%', left: '80%', backgroundColor: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></div>
            </div>
            <div className="sonar-text-overlay">
              Ping Interval: 2.5s | Anchor Nodes: 0 | Unknown Nodes: 0
            </div>
          </div>
        </div>

        {/* Project Context & Progress Details */}
        <div className="glass-panel system-details-panel">
          <h3 className="panel-title">System Parameters Overview</h3>
          <div className="details-list">
            <div className="details-item">
              <span className="details-label">Project Phase</span>
              <span className="details-badge green">Phase 1: Foundation</span>
            </div>
            <div className="details-item">
              <span className="details-label">Localization Mode</span>
              <span className="details-badge orange">Dynamic AUV-Assisted</span>
            </div>
            <div className="details-item">
              <span className="details-label">3D Coords Bounds</span>
              <span className="details-val">1000m x 1000m x 500m</span>
            </div>
            <div className="details-item">
              <span className="details-label">Sound Speed (Water)</span>
              <span className="details-val">~1500 m/s (Stratified)</span>
            </div>
            <div className="details-item">
              <span className="details-label">Prediction Algorithms</span>
              <span className="details-val">LSTM, GRU, EKF</span>
            </div>
            <div className="details-item">
              <span className="details-label">Primary Noise Model</span>
              <span className="details-val">Stratified Gaussian + Multipath</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
