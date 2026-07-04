import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const WorkspaceContext = createContext(null);

function loadStored(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function WorkspaceProvider({ children }) {
  const [queryWebhook, setQueryWebhook] = useState(() => loadStored('queryWebhook', ''));
  const [uploadWebhook, setUploadWebhook] = useState(() => loadStored('uploadWebhook', ''));
  const [docs, setDocs] = useState([]);
  const [turns, setTurns] = useState([]);
  const [queryCount, setQueryCount] = useState(0);
  const [lastLatency, setLastLatency] = useState(null);
  const [pipelineStage, setPipelineStage] = useState(4); // 0-4, 4 = idle/complete
  const [trainedToday, setTrainedToday] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => localStorage.setItem('queryWebhook', queryWebhook), [queryWebhook]);
  useEffect(() => localStorage.setItem('uploadWebhook', uploadWebhook), [uploadWebhook]);

  const isConnected = useMemo(
    () => queryWebhook.trim().length > 8 || uploadWebhook.trim().length > 8,
    [queryWebhook, uploadWebhook]
  );

  const markTrainedToday = () => setTrainedToday(true);
  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const value = {
    queryWebhook, setQueryWebhook,
    uploadWebhook, setUploadWebhook,
    docs, setDocs,
    turns, setTurns,
    queryCount, setQueryCount,
    lastLatency, setLastLatency,
    pipelineStage, setPipelineStage,
    trainedToday, markTrainedToday,
    isConnected,
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within a WorkspaceProvider');
  return ctx;
}
