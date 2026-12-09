import React, { useState } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import KasaHome from './pages/KasaHome';
import LibraryCatalog from './pages/LibraryCatalog';
import Gallery from './pages/Gallery';
import AboutKasa from './pages/AboutKasa';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import { useAuth } from './context/AuthContext';

/* Minimal icons inline to avoid adding a dependency */
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

function App() {
  const { isLibrarian, loading, user, signInWithGoogle, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ministriesOpen, setMinistriesOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-kasa-cream">
        <div className="text-xl font-serif font-medium text-kasa-green">Loading KASA…</div>
      </div>
    );
  }

  const desktopLink = ({ isActive }) =>
    `text-[13px] font-medium tracking-wide pb-0.5 transition-colors duration-150 ${
      isActive ? 'text-kasa-charcoal border-b-2 border-kasa-charcoal' : 'text-kasa-charcoal hover:text-kasa-green'
    }`;

  const mobileLink = ({ isActive }) =>
    `block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ${
      isActive ? 'bg-kasa-green text-white' : 'text-kasa-charcoal hover:bg-kasa-goldSoft hover:text-kasa-green'
    }`;

  return (
    <div className="min-h-screen bg-kasa-cream">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-kasa-border shadow-sm">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <div className="flex h-16 items-center justify-between gap-6">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="KASA home">
              <img src="/kasa.jpg" alt="KASA Logo" className="h-10 w-auto object-contain rounded-full" />
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-kasa-charcoal">KASA</span>
                <span className="text-[9px] tracking-widest uppercase text-kasa-muted hidden sm:block max-w-[140px] leading-tight">
                  Kakinada Adventist<br />Students&rsquo; Association
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-5 lg:gap-7">
              <NavLink to="/" end className={desktopLink}>Home</NavLink>
              <NavLink to="/about" className={desktopLink}>About</NavLink>

              {/* Ministries dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setMinistriesOpen(true)}
                onMouseLeave={() => setMinistriesOpen(false)}
              >
                <button className="flex items-center gap-1 text-[13px] font-medium tracking-wide text-kasa-charcoal hover:text-kasa-green transition-colors duration-150">
                  Ministries <ChevronDown />
                </button>
                {ministriesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-52 bg-white border border-kasa-border rounded-xl shadow-soft py-1.5 z-50">
                    <Link to="/about" className="block px-4 py-2 text-sm text-kasa-charcoal hover:bg-kasa-goldSoft hover:text-kasa-green transition-colors">
                      Worship &amp; Spiritual Growth
                    </Link>
                    <Link to="/about" className="block px-4 py-2 text-sm text-kasa-charcoal hover:bg-kasa-goldSoft hover:text-kasa-green transition-colors">
                      Fellowship &amp; Community
                    </Link>
                    <Link to="/about" className="block px-4 py-2 text-sm text-kasa-charcoal hover:bg-kasa-goldSoft hover:text-kasa-green transition-colors">
                      Service &amp; Outreach
                    </Link>
                  </div>
                )}
              </div>

              <NavLink to="/library" className={desktopLink}>Library</NavLink>
              <NavLink to="/contact" className={desktopLink}>Events</NavLink>
              <NavLink to="/gallery" className={desktopLink}>Gallery</NavLink>
              <NavLink to="/contact" className={desktopLink}>Contact</NavLink>
              {isLibrarian && <NavLink to="/admin" className={desktopLink}>Admin</NavLink>}
            </div>

            {/* Desktop right: Login button */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              {user ? (
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-white bg-kasa-green rounded-lg px-4 py-2 hover:bg-kasa-greenHover transition-colors duration-150"
                >
                  <UserIcon /> Logout
                </button>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-white bg-kasa-green rounded-lg px-4 py-2 hover:bg-kasa-greenHover transition-colors duration-150"
                >
                  <UserIcon /> Librarian Login
                </button>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-kasa-border bg-white text-kasa-charcoal hover:bg-kasa-goldSoft transition-colors"
              onClick={() => setMobileOpen(p => !p)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-kasa-border bg-white">
            <div className="w-full px-4 sm:px-8 lg:px-14 py-3 space-y-1">
              {[['/', 'Home', true], ['/about', 'About'], ['/library', 'Library'], ['/gallery', 'Gallery'], ['/contact', 'Events & Contact']].map(([to, label, end]) => (
                <NavLink key={to} to={to} end={!!end} onClick={() => setMobileOpen(false)} className={mobileLink}>{label}</NavLink>
              ))}
              {isLibrarian && <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={mobileLink}>Admin</NavLink>}
              <div className="pt-3 border-t border-kasa-border">
                {user ? (
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="w-full inline-flex items-center gap-2 justify-center bg-kasa-green text-white text-sm font-semibold rounded-lg px-4 py-2.5 hover:bg-kasa-greenHover transition-colors">
                    <UserIcon /> Logout
                  </button>
                ) : (
                  <button onClick={() => { signInWithGoogle(); setMobileOpen(false); }}
                    className="w-full inline-flex items-center gap-2 justify-center bg-kasa-green text-white text-sm font-semibold rounded-lg px-4 py-2.5 hover:bg-kasa-greenHover transition-colors">
                    <UserIcon /> Librarian Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Page content */}
      <div className="pt-16">
        <Routes>
          <Route path="/"       element={<KasaHome />} />
          <Route path="/about"  element={<AboutKasa />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/library" element={<LibraryCatalog />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin"  element={<AdminDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
