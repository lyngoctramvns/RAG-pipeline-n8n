import React from 'react';
import TopBar from '../../components/TopBar/TopBar.jsx';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import Console from './Console.jsx';
import WebhookPanel from './WebhookPanel.jsx';

export default function AskAssistant() {
  const { isConnected } = useWorkspace();

  return (
    <section className="view active">
      <TopBar
        crumb="workspace / ask assistant"
        title="Ask Assistant"
        right={
          <div className="badge">
            <span className={`dot ${isConnected ? 'live' : ''}`}></span>
            <span>{isConnected ? 'connected' : 'not connected'}</span>
          </div>
        }
      />
      <div style={{ padding: '22px 28px 28px' }}>
        <div className="ask-grid">
          <Console />
          <WebhookPanel />
        </div>
      </div>
    </section>
  );
}
