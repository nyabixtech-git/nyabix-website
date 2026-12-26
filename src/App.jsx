import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Header from './v2/Header';
import FooterV2 from './v2/FooterV2';
import './components/Footer.css';
import ScrollManager from './components/ScrollManager';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import './styles/theme-arctic.css';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <main id="main-content" style={{ minHeight: '60vh' }} aria-busy="true" />
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Header />
      <ErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/services" element={<Navigate to="/#services" replace />} />
            <Route path="/capabilities" element={<Navigate to="/#services" replace />} />
            <Route path="/industries" element={<Navigate to="/#industries" replace />} />
            <Route path="/sectors" element={<Navigate to="/#industries" replace />} />
            <Route path="/solutions" element={<Navigate to="/#solutions" replace />} />
            <Route path="/clients" element={<Navigate to="/#clients" replace />} />
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="/work" element={<Navigate to="/#work" replace />} />
            <Route path="/case-studies" element={<Navigate to="/#work" replace />} />
            <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <FooterV2 />
    </BrowserRouter>
  );
}
