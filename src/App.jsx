import React, { useState } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import KasaHome from './pages/KasaHome';
import LibraryCatalog from './pages/LibraryCatalog';
import Gallery from './pages/Gallery';
import AboutKasa from './pages/AboutKasa';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import { useAuth } from './context/AuthContext';

function App() {
  const { isLibrarian, loading, user, signInWithGoogle, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl font-semibold text-indigo-600">
          Loading KASA Website...
        </div>
      </div>
    );
  }

  const navLinkClass =
    'relative px-3 py-2 text-xs tracking-[0.18em] font-semibold uppercase transition-colors duration-200 text-gray-800 hover:text-gray-950';

  const navLinkActiveClass =
    'relative px-3 py-2 text-xs tracking-[0.18em] font-semibold uppercase text-gray-950';

  const renderNavLink = (to, label, extra = '') => (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `${isActive ? navLinkActiveClass : navLinkClass} ${extra}`
      }
    >
      <span className="relative">
        {label}
        <span className="absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0 bg-gray-900 transition-transform duration-200 group-hover:scale-x-100" />
      </span>
    </NavLink>
  );

  const primaryButtonClasses =
    'inline-flex items-center justify-center rounded-full border border-gray-900 bg-gray-900 px-5 py-2 text-xs font-semibold tracking-[0.18em] uppercase text-white hover:bg-white hover:text-gray-900 transition-colors duration-200';

  const outlineButtonClasses =
    'inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-5 py-2 text-xs font-semibold tracking-[0.18em] uppercase text-gray-900 hover:border-gray-900 hover:text-gray-950 transition-colors duration-200';

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/kasa.jpg"
                alt="KASA Logo"
                className="h-12 w-auto object-contain rounded-full"
              />
              <div className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-[0.42em] uppercase text-gray-900">
                  KASA
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase text-gray-500 hidden sm:block">
                  Public Campus Ministries | India
                </span>
              </div>
            </Link>

            {/* Center: Desktop Nav */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {renderNavLink('/', 'Home', 'group')}
              {renderNavLink('/about', 'About', 'group')}
              {renderNavLink('/library', 'Library', 'group')}
              {renderNavLink('/gallery', 'Gallery', 'group')}
              {renderNavLink('/contact', 'Contact', 'group')}
              {isLibrarian && renderNavLink('/admin', 'Admin', 'group')}
            </div>

            {/* Right: Buttons + AIAASA Logo (desktop) */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <button
                  onClick={logout}
                  className={outlineButtonClasses}
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className={outlineButtonClasses}
                >
                  Librarian Login
                </button>
              )}
              <img
                src="/aiaasa.png"
                alt="AIAASA Logo"
                className="h-10 w-auto object-contain hidden lg:block"
              />
            </div>

            {/* Mobile: Right side */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-900 hover:border-gray-900 hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
              >
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      d="M4 7h16M4 12h16M4 17h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 py-3 space-y-2">
              <div className="flex flex-col gap-1">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  About
                </NavLink>
                <NavLink
                  to="/library"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  Library
                </NavLink>
                <NavLink
                  to="/gallery"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  Gallery
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  Contact
                </NavLink>
                {isLibrarian && (
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase ${
                        isActive
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-800 hover:bg-gray-100'
                      }`
                    }
                  >
                    Admin
                  </NavLink>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-2">
                {user ? (
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className={outlineButtonClasses}
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      signInWithGoogle();
                      setMobileOpen(false);
                    }}
                    className={outlineButtonClasses}
                  >
                    Librarian Login
                  </button>
                )}
                <button className={primaryButtonClasses}>Give</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Page content with top padding to offset fixed navbar */}
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<KasaHome />} />
          <Route path="/about" element={<AboutKasa />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/library" element={<LibraryCatalog />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
