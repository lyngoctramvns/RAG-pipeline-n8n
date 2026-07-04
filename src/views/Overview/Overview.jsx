import React from 'react';
import TopBar from '../../components/TopBar/TopBar.jsx';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import StatCard from './StatCard.jsx';
import PipelineStrip from './PipelineStrip.jsx';

export default function Overview() {
  const { docs, queryCount, lastLatency, pipelineStage } = useWorkspace();
  const indexedCount = docs.filter(d => d.status === 'indexed').length;
  const isIdle = pipelineStage >= 4;

  return (
    <section className="view active">
      <TopBar
        crumb="workspace / overview"
        title="Overview"
        right={
          <div className="badge">
            <span className={`dot ${isIdle ? '' : 'live'}`}></span>
            <span>{isIdle ? 'pipeline idle' : 'pipeline running'}</span>
          </div>
        }
      />
      <div style={{ padding: '26px 28px 40px' }}>
        <div className="stat-grid">
          <StatCard label="Documents indexed" value={indexedCount} delta={`of ${docs.length} uploaded`} />
          <StatCard label="Queries today" value={queryCount} delta="this session" />
          <StatCard label="Avg. response time" value={lastLatency ? `${lastLatency}ms` : '—'} delta="last query" />
          <StatCard label="Pipeline status" value={isIdle ? 'Idle' : 'Ingesting'} delta="n8n webhook" small />
        </div>

        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Ingestion pipeline</div>
              <div className="card-sub">Stages a document moves through after upload</div>
            </div>
          </div>
          <PipelineStrip activeStage={pipelineStage} />
        </div>
      </div>
    </section>
  );
}
