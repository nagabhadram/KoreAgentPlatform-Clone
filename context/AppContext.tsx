import React, { createContext, useState, useEffect } from 'react';
import { saveData, loadData } from '../storage/storageService';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [apps, setApps] = useState([]);
  const [agents, setAgents] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [messages, setMessages] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);

  // Load data on start
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    const storedApps = await loadData('apps');
    const storedAgents = await loadData('agents');
    const storedApiKey = await loadData('apiKey');
    const storedMessages = await loadData('messages');

    if (storedApps) setApps(storedApps);
    if (storedAgents) setAgents(storedAgents);
    if (storedApiKey) setApiKey(storedApiKey);
    if (storedMessages) setMessages(storedMessages);
  };

  // Save when data changes
  useEffect(() => { saveData('apps', apps); }, [apps]);
  useEffect(() => { saveData('agents', agents); }, [agents]);
  useEffect(() => { saveData('apiKey', apiKey); }, [apiKey]);
  useEffect(() => { saveData('messages', messages); }, [messages]);

  return (
    <AppContext.Provider
      value={{
        apps,
        setApps,
        agents,
        setAgents,
        apiKey,
        setApiKey,
        messages,
        setMessages,
        selectedAgent,
        setSelectedAgent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};