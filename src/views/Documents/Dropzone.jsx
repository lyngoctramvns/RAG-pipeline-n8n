import React, { useState, useRef } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { uploadDocument } from '../../api/n8n.js';
import { formatSize, wait } from '../../utils/format.js';

export default function Dropzone() {
  const { uploadWebhook, setDocs, setPipelineStage } = useWorkspace();
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList);
    for (const file of files) {
      const id = `doc_${Math.random().toString(36).slice(2, 8)}`;
      const ext = (file.name.split('.').pop() || 'file').slice(0, 4).toUpperCase();
      const doc = {
        id, ext,
        name: file.name,
        size: formatSize(file.size),
        uploaded: 'just now',
        status: 'queued',
        statusLabel: 'Queued'
      };
      setDocs(prev => [doc, ...prev]);

      if (uploadWebhook) {
        try {
          setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'processing', statusLabel: 'Processing' } : d));
          setPipelineStage(1);
          await uploadDocument(uploadWebhook, file);
          setPipelineStage(4);
          setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'indexed', statusLabel: 'Indexed' } : d));
        } catch {
          setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'failed', statusLabel: 'Failed' } : d));
        }
      } else {
        // No webhook configured yet — simulate pipeline progression for demo purposes.
        await simulateIngestion(id);
      }
    }
  };

  async function simulateIngestion(id) {
    const setStatus = (status, statusLabel) =>
      setDocs(prev => prev.map(d => d.id === id ? { ...d, status, statusLabel } : d));

    setPipelineStage(1);
    setStatus('processing', 'Parsing');
    await wait(700);
    setPipelineStage(2);
    setStatus('processing', 'Chunking');
    await wait(700);
    setPipelineStage(3);
    setStatus('processing', 'Embedding');
    await wait(800);
    setPipelineStage(4);
    setStatus('indexed', 'Indexed');
  }

  return (
    <div
      className={`dropzone ${dragging ? 'drag' : ''}`}
      onClick={() => fileInputRef.current?.click()}
      onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ margin: '0 auto 10px', display: 'block', width: 26, height: 26 }}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
      <div className="dropzone-title">Drop files to upload, or click to browse</div>
      <div className="dropzone-sub">PDF, DOCX, TXT, MD — sent to your n8n ingestion webhook</div>
      <input
        type="file"
        ref={fileInputRef}
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
