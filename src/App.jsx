import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import KasaHome from './pages/KasaHome';
import NoIndex from './components/layout/NoIndex';
import AnnouncementStrip from './components/layout/AnnouncementStrip';
import SiteHeader from './components/layout/SiteHeader';
import ScrollManager from './components/layout/ScrollManager';
import { useAuth } from './context/AuthContext';

// Pages other than the homepage load only when someone opens them
const LibraryCatalog = lazy(() => import('./pages/LibraryCatalog'));
const BookDetails = lazy(() => import('./pages/BookDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const AboutKasa = lazy(() => import('./pages/AboutKasa'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoading = () => (
  <p role="status" className="py-32 text-center text-muted">Loading…</p>
);

function App() {
  const { loading } = useAuth();
  const { pathname } = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-xl font-serif font-medium text-navy">Loading KASA…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <ScrollManager />
      {['/', '/about', '/contact', '/gallery', '/library'].includes(pathname) && <AnnouncementStrip />}
      <SiteHeader />

      {/* Page content */}
      <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/" element={<KasaHome />} />
        <Route path="/about" element={<AboutKasa />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/library" element={<LibraryCatalog />} />
        <Route path="/library/:bookId" element={<BookDetails />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/admin" element={<NoIndex title="Admin | KASA"><AdminDashboard /></NoIndex>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </div>
  );
}

export default App;
