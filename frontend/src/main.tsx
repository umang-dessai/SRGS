import React from 'react';
import ReactDOM from 'react-dom/client';
import PortalSelector from './app/PortalSelector';
import './styles/index.css';
import { initializeTestData } from './utils/testDataInitializer';

// Initialize test data on app startup
initializeTestData();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PortalSelector />
  </React.StrictMode>
);
