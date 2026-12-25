import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Header from './v2/Header';
import FooterV2 from './v2/FooterV2';
import './components/Footer.css';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import CaseStudyPage from './pages/CaseStudyPage';
import NotFound from './pages/NotFound';
import './styles/theme-arctic.css';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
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
      <FooterV2 />
    </BrowserRouter>
  );
}
