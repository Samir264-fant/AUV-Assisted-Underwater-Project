import React from 'react';

export default function MetricCard({ label, value, subtext, icon, trend }) {
  const getTrendColor = () => {
    if (!trend) return 'var(--text-muted)';
    if (trend === 'up') return 'var(--status-active)';
    if (trend === 'down') return 'var(--status-error)';
    return 'var(--status-pending)';
  };

  return (
    <div className="glass-panel metric-card">
      <div className="metric-header">
        <span className="metric-label">{label}</span>
        <div className="metric-icon-container">
          {icon}
        </div>
      </div>
      <div className="metric-value-container">
        <div className="metric-value">{value}</div>
        {subtext && (
          <div className="metric-subtext" style={{ color: getTrendColor() }}>
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
}
