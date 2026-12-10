import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import KasaHome from './pages/KasaHome';
import LibraryCatalog from './pages/LibraryCatalog';
import BookDetails from './pages/BookDetails';
import Gallery from './pages/Gallery';
import AboutKasa from './pages/AboutKasa';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import AnnouncementStrip from './components/layout/AnnouncementStrip';
import SiteHeader from './components/layout/SiteHeader';
import ScrollManager from './components/layout/ScrollManager';
import { useAuth } from './context/AuthContext';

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
      <Routes>
        <Route path="/" element={<KasaHome />} />
        <Route path="/about" element={<AboutKasa />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/library" element={<LibraryCatalog />} />
        <Route path="/library/:bookId" element={<BookDetails />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
