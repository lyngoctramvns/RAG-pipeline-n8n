import React, { useState } from 'react';
import TopBar from '../../components/TopBar/TopBar.jsx';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';

export default function Settings() {
  const { queryWebhook, setQueryWebhook, uploadWebhook, setUploadWebhook } = useWorkspace();
  const [saved, setSaved] = useState(false);

  return (
    <section className="view active">
      <TopBar crumb="workspace / webhook settings" title="Webhook Settings" />
      <div className="webhooks placeholder" style={{ padding: '22px 28px 40px', width: '100%' }}>
        <div className="card">
          <label className="field-label">Query webhook (Ask Assistant)</label>
          <input
            type="text"
            className="text-input"
            placeholder="https://your-n8n.host/webhook/rag-query"
            value={queryWebhook}
            onChange={(e) => setQueryWebhook(e.target.value)}
          />
          <div className="field-hint">Called when a user sends a message in Ask Assistant.</div>
        </div>
        <div className="card">
          <label className="field-label">Upload webhook (Documents)</label>
          <input
            type="text"
            className="text-input"
            placeholder="https://your-n8n.host/webhook/rag-upload"
            value={uploadWebhook}
            onChange={(e) => { setUploadWebhook(e.target.value); setSaved(true); }}
          />
          <div className="field-hint">
            Called with <code>multipart/form-data</code> for each uploaded file.
            Expected response: <code>{'{ "status": "queued", "docId": "..." }'}</code>
          </div>
        </div>
        <div className="card-status">
          <div className="status-line">
            <span className={`dot ${saved ? 'live' : ''}`}></span>
            <span>{saved ? 'Saved for this session' : 'Not saved this session'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
