import React from 'react';

export default function ConsoleTurn({ kind, text, meta }) {
  return (
    <div className={`turn ${kind}`}>
      <div className="turn-label">{kind === 'in' ? 'you' : 'agent'}</div>
      <div className="turn-body">{text}</div>
      {meta && <div className="turn-meta">{meta}</div>}
    </div>
  );
}
