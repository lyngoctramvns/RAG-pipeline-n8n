import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';

export default function WebhookPanel() {
  const { queryWebhook, setQueryWebhook } = useWorkspace();
  const connected = queryWebhook.trim().length > 8;

  return (
    <div className="card" style={{ padding: '18px 18px' }}>
      <div className="card-title" style={{ marginBottom: 14 }}>Agent connection</div>
      <label className="field-label">n8n webhook URL (query)</label>
      <input
        type="text"
        className="text-input"
        placeholder="https://your-n8n.host/webhook/rag-query"
        value={queryWebhook}
        onChange={(e) => setQueryWebhook(e.target.value)}
      />
      <div className="field-hint">
        POST body: <code>{'{ "query": "..." }'}</code><br />
        Expected response: <code>{'{ "answer": "...", "sources": [...] }'}</code>
      </div>
      <div className="status-line">
        <span className={`dot ${connected ? 'live' : ''}`}></span>
        <span>{connected ? 'Endpoint set' : 'No endpoint set'}</span>
      </div>
    </div>
  );
}
