# Atlas — Knowledge Assistant Dashboard

A React + Vite dashboard for testing and monitoring a RAG pipeline running in n8n.

## Setup

```bash
npm install
npm run dev
```

## Structure

```
src/
  api/n8n.js                 fetch wrappers for the n8n webhooks
  context/WorkspaceContext.jsx   shared state: webhook URLs, docs, chat turns, calendar
  hooks/useTrainingCalendar.js   streak + month-grid calculation
  components/
    Sidebar/                 nav + connection status
    TopBar/                  page header used by every view
  views/
    Overview/                stat cards + ingestion pipeline strip
    AskAssistant/             chat-style console that POSTs to your query webhook
    Documents/                drag-and-drop upload + status table
    TrainingCalendar/         daily usage streak calendar
    Settings/                 webhook URL configuration
  styles/
    tokens.css                design tokens (dark theme colors, fonts)
    app.css                   component styles
```

## Wiring up n8n

Set your webhook URLs in **Webhook Settings** (or directly in Ask Assistant / Documents).
They're saved to `localStorage` so they persist across reloads.

**Query webhook** — POST body:
```json
{ "query": "..." }
```
Expected response:
```json
{ "answer": "...", "sources": [] }
```

**Upload webhook** — receives `multipart/form-data` with a `file` field.
Expected response:
```json
{ "status": "queued", "docId": "..." }
```

If your n8n workflow returns a different response shape, update `src/api/n8n.js`.

### CORS
Since the browser calls your n8n webhook directly, your n8n instance needs to allow
requests from wherever this dashboard is hosted (its CORS settings, or a reverse proxy).

## Notes

- The Documents tab simulates the ingestion pipeline stages (Parse → Chunk → Embed → Index)
  when no upload webhook is set, so you can see the flow before the backend exists.
- The Training Calendar's history before today is placeholder data (deterministic per day,
  see `useTrainingCalendar.js`). Swap it for a real usage log once you're tracking queries
  server-side.
- "Trained today" currently triggers as soon as a query is *sent*, not once a response comes
  back successfully. If you'd rather only count confirmed answers, move the
  `markTrainedToday()` call in `Console.jsx` to the success branch of the `askAgent` call.

## Build

```bash
npm run build
npm run preview
```
