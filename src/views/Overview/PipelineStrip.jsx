import React from 'react';

const STAGES = ['Upload', 'Parse', 'Chunk', 'Embed', 'Index'];

export default function PipelineStrip({ activeStage }) {
  return (
    <div className="pipeline">
      {STAGES.map((label, i) => (
        <React.Fragment key={label}>
          <div className={`pstep ${i > activeStage ? 'pending' : ''}`}>
            <div className="node">{i + 1}</div>
            <div className="label">{label}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
