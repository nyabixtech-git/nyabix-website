import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css'; // load first so component styles can override it
import App from './App.jsx';
import nyabixLogo from './assets/nyabix-logo.png';
import { runPreloader } from './preloader';

const preloaderImg = document.getElementById('preloader-logo');
if (preloaderImg) {
  preloaderImg.src = nyabixLogo;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

runPreloader(1000);
