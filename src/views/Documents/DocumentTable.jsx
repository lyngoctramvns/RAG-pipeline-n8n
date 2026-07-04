import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';

export default function DocumentTable() {
  const { docs } = useWorkspace();

  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Size</th><th>Uploaded</th><th>Status</th></tr>
      </thead>
      <tbody>
        {docs.length === 0 ? (
          <tr className="empty-row"><td colSpan={4}>No documents uploaded yet</td></tr>
        ) : (
          docs.map(doc => (
            <tr key={doc.id}>
              <td>
                <div className="doc-name">
                  <div className="doc-icon">{doc.ext}</div>
                  <div>
                    <div>{doc.name}</div>
                    <div className="doc-sub">{doc.id}</div>
                  </div>
                </div>
              </td>
              <td>{doc.size}</td>
              <td>{doc.uploaded}</td>
              <td>
                <span className={`pill ${doc.status}`}>
                  <span className="mini-dot"></span>{doc.statusLabel}
                </span>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
