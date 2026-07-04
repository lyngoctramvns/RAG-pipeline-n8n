// Thin wrappers around your n8n webhooks. Keeping fetch calls here (rather
// than inline in components) makes them easy to mock in tests and easy to
// change if your n8n workflow's request/response shape changes.

/**
 * Sends a query to the RAG agent's n8n webhook.
 * Expected n8n response shape: { answer: string, sources?: any[] }
 */
export async function askAgent(webhookUrl, query) {
  if (!webhookUrl) {
    throw new Error('No webhook URL set — add one in Ask Assistant or Settings.');
  }
  const start = performance.now();
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });
  const latency = Math.round(performance.now() - start);

  if (!res.ok) {
    throw new Error(`n8n returned ${res.status}`);
  }
  const data = await res.json();
  const answer = data.answer || data.output || JSON.stringify(data);
  return { answer, latency, status: res.status, raw: data };
}

/**
 * Uploads a single file to the ingestion n8n webhook.
 * Expected n8n response shape: { status: 'queued' | 'indexed', docId: string }
 */
export async function uploadDocument(webhookUrl, file) {
  if (!webhookUrl) {
    throw new Error('No upload webhook set.');
  }
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(webhookUrl, { method: 'POST', body: form });
  if (!res.ok) {
    throw new Error(`Upload failed (${res.status})`);
  }
  return res.json();
}
