import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css'; // load first so component styles can override it
import App from './App.jsx';
import { runPreloader } from './preloader';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

runPreloader(1800);
