import React from 'react';
import TopBar from '../../components/TopBar/TopBar.jsx';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { useTrainingCalendar } from '../../hooks/useTrainingCalendar.js';
import CalendarGrid from './CalendarGrid.jsx';

export default function TrainingCalendar() {
  const { trainedToday } = useWorkspace();
  const { days, firstDow, streak, trainedCount, pastDaysSoFar } = useTrainingCalendar(trainedToday);

  return (
    <section className="view active">
      <TopBar
        crumb="workspace / training calendar"
        title="Training Calendar"
        right={
          <div className="badge">
            <span className={`dot ${trainedToday ? 'live' : ''}`}></span>
            <span>{trainedToday ? 'trained today' : 'no activity today'}</span>
          </div>
        }
      />
      <div style={{ padding: '22px 28px 40px' }}>
        <div className="stat-grid" style={{ marginBottom: 16 }}>
          <div className="stat-card">
            <div className="stat-label">Current streak</div>
            <div className="stat-value">{streak} {streak === 1 ? 'day' : 'days'}</div>
            <div className="stat-delta flat">consecutive days trained</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Trained this month</div>
            <div className="stat-value">{trainedCount}</div>
            <div className="stat-delta flat">of {pastDaysSoFar} days so far</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Today</div>
            <div className="stat-value" style={{ fontSize: 18 }}>{trainedToday ? 'Trained' : 'Not yet'}</div>
            <div className="stat-delta flat">based on Ask Assistant use</div>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">This month</div>
              <div className="card-sub">A day counts as "trained" once the assistant has been asked about document content</div>
            </div>
            <div className="cal-legend">
              <div className="item"><span className="swatch trained"></span>Trained</div>
              <div className="item"><span className="swatch none"></span>No activity</div>
              <div className="item"><span className="swatch today"></span>Today</div>
            </div>
          </div>
          <CalendarGrid days={days} firstDow={firstDow} />
        </div>
      </div>
    </section>
  );
}
