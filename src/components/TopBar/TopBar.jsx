import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';

export default function TopBar({ crumb, title, right }) {
  const { sidebarOpen, toggleSidebar } = useWorkspace();

  return (
    <div className="topbar">
      <button
        type="button"
        className={`mobile-menu-toggle ${sidebarOpen ? 'open' : ''}`}
        onClick={toggleSidebar}
        aria-label="Toggle navigation"
        aria-expanded={sidebarOpen}
      >
        <span />
        <span />
        <span />
      </button>
      <div className="crumb title">
        <div className="crumb">{crumb}</div>
        <h1>{title}</h1>
      </div>
      {right && <div className="topbar-right">{right}</div>}
    </div>
  );
}
