import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import SectorsPage from './pages/SectorsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import InsightsPage from './pages/InsightsPage';
import InsightArticlePage from './pages/InsightArticlePage';
import { useSiteInteractions } from './hooks/useSiteInteractions';

export default function App() {
  const location = useLocation();
  useSiteInteractions(location.pathname);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug/" element={<ServicePage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/sectors/" element={<SectorsPage />} />
          <Route path="/sectors" element={<SectorsPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/insights/" element={<InsightsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug/" element={<InsightArticlePage />} />
          <Route path="/insights/:slug" element={<InsightArticlePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
