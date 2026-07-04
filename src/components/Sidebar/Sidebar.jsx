import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';

const NAV_PRIMARY = [
  { id: 'overview', label: 'Overview' },
  { id: 'ask', label: 'Ask Assistant' },
  { id: 'documents', label: 'Documents' },
  { id: 'calendar', label: 'Training Calendar' },
];

const NAV_CONFIG = [
  { id: 'settings', label: 'Webhook Settings' },
];

export default function Sidebar({ activeView, onNavigate, isOpen, onClose }) {
  const { isConnected } = useWorkspace();

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="brand">
        <button type="button" className="sidebar-close" onClick={onClose} aria-label="Close navigation">
          ×
        </button>
        <div className="brand-mark">A</div>
        <div>
          <div className="brand-name">Atlas</div>
          <div className="brand-sub">knowledge assistant</div>
        </div>
      </div>

      <div className="nav-group-label">Workspace</div>
      <div className="nav">
        {NAV_PRIMARY.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="nav-group-label">Configure</div>
      <div className="nav">
        {NAV_CONFIG.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="env-badge">
        <div className="row"><span className="k">n8n environment</span></div>
        <div className="row">
          <span className="v">
            <span className={`dot ${isConnected ? 'live' : ''}`}></span>
            {isConnected ? 'connected' : 'not connected'}
          </span>
        </div>
      </div>

      <div className="user-card">
        <div className="user-avatar">KM</div>
        <div>
          <div className="user-name">Kumo</div>
          <div className="user-role">QA / Workspace Admin</div>
        </div>
      </div>
    </aside>
  );
}
