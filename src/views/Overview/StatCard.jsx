import React from 'react';

export default function StatCard({ label, value, delta, small }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={small ? { fontSize: 18 } : undefined}>{value}</div>
      <div className="stat-delta flat">{delta}</div>
    </div>
  );
}
