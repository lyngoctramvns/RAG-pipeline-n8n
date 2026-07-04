import React, { useState } from 'react';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Overview from './views/Overview/Overview.jsx';
import AskAssistant from './views/AskAssistant/AskAssistant.jsx';
import Documents from './views/Documents/Documents.jsx';
import TrainingCalendar from './views/TrainingCalendar/TrainingCalendar.jsx';
import Settings from './views/Settings/Settings.jsx';

const VIEWS = {
  overview: Overview,
  ask: AskAssistant,
  documents: Documents,
  calendar: TrainingCalendar,
  settings: Settings,
};

function AppShell({ activeView, onNavigate }) {
  const { sidebarOpen, toggleSidebar, closeSidebar } = useWorkspace();
  const ActiveView = VIEWS[activeView];

  return (
    <>
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      <Sidebar
        activeView={activeView}
        onNavigate={onNavigate}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />
      <main className="main">
        <ActiveView onToggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
      </main>
    </>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState('overview');

  const handleNavigate = (view) => {
    setActiveView(view);
  };

  return (
    <WorkspaceProvider>
      <div className="shell">
        <AppShell activeView={activeView} onNavigate={handleNavigate} />
      </div>
    </WorkspaceProvider>
  );
}
