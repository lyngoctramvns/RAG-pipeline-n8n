import React from 'react';
import TopBar from '../../components/TopBar/TopBar.jsx';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import Dropzone from './Dropzone.jsx';
import DocumentTable from './DocumentTable.jsx';

export default function Documents() {
  const { docs } = useWorkspace();

  return (
    <section className="view active">
      <TopBar
        crumb="workspace / documents"
        title="Documents"
        right={<div className="badge"><span>{docs.length} {docs.length === 1 ? 'file' : 'files'}</span></div>}
      />
      <div style={{ padding: '22px 28px 40px' }}>
        <div className="card" style={{ marginBottom: 16 }}>
          <Dropzone />
        </div>
        <div className="card">
          <div className="card-head">
            <div className="card-title">Uploaded documents</div>
          </div>
          <DocumentTable />
        </div>
      </div>
    </section>
  );
}
