import React, { useState, useRef, useEffect } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { askAgent } from '../../api/n8n.js';
import ConsoleTurn from './ConsoleTurn.jsx';

export default function Console() {
  const {
    queryWebhook, turns, setTurns,
    setQueryCount, setLastLatency, markTrainedToday
  } = useWorkspace();

  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const logRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [turns]);

  const autosize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  async function send() {
    const text = input.trim();
    if (!text || sending) return;

    const userTurnId = crypto.randomUUID();
    const pendingId = crypto.randomUUID();

    setTurns(prev => [
      ...prev,
      { id: userTurnId, kind: 'in', text },
      { id: pendingId, kind: 'out', text: 'Waiting for response…', meta: 'sending…' }
    ]);
    setInput('');
    setSending(true);
    markTrainedToday(); // an assistant question about document content counts as "trained" today

    try {
      const { answer, latency, status } = await askAgent(queryWebhook, text);
      setTurns(prev => prev.map(t =>
        t.id === pendingId ? { ...t, text: answer, meta: `${latency}ms · ${status}` } : t
      ));
      setLastLatency(latency);
    } catch (err) {
      setTurns(prev => prev.map(t =>
        t.id === pendingId ? { ...t, text: `Request failed — ${err.message}`, meta: 'error' } : t
      ));
    } finally {
      setSending(false);
      setQueryCount(prev => prev + 1);
    }
  }

  return (
    <div className="console">
      <div className="console-log" ref={logRef}>
        {turns.length === 0 && (
          <div className="console-empty">
            Input you send here is posted to your n8n webhook. The agent's response streams
            back into this log, along with latency and status.
          </div>
        )}
        {turns.map(turn => <ConsoleTurn key={turn.id} {...turn} />)}
      </div>
      <div className="console-input">
        <div className="console-input-row">
          <textarea
            ref={textareaRef}
            rows={1}
            placeholder="Ask the agent something…"
            value={input}
            onChange={(e) => { setInput(e.target.value); autosize(); }}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-primary" onClick={send} disabled={sending}>Send</button>
        </div>
      </div>
    </div>
  );
}
