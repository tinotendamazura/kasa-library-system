import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Menu, UserRound, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { church } from '../../data/homeContent';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/#sabbath', label: 'Worship' },
  { to: '/library', label: 'Library' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const SiteHeader = () => {
  const { isLibrarian, user, signInWithGoogle, logout } = useAuth();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const allLinks = isLibrarian ? [...links, { to: '/admin', label: 'Admin' }] : links;
  // A book page counts as part of the Library
  const current = pathname.startsWith('/library/') ? '/library' : `${pathname}${hash === '#sabbath' ? hash : ''}`;

  // While the mobile menu is open: close on Escape and keep focus inside the header
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = [...headerRef.current.querySelectorAll('a[href], button')].filter(
        (el) => el.getClientRects().length > 0,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!headerRef.current.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Close if the window grows to the desktop layout
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = (event) => event.matches && setOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const authButton = (extra) => (
    <button
      type="button"
      onClick={() => {
        setOpen(false);
        if (user) logout();
        else signInWithGoogle();
      }}
      className={`min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-cream/60 px-5 text-sm font-semibold text-cream transition duration-150 hover:border-gold hover:text-gold ${extra}`}
    >
      {user ? <LogOut size={18} strokeWidth={1.75} aria-hidden="true" /> : <UserRound size={18} strokeWidth={1.75} aria-hidden="true" />}
      {user ? 'Logout' : 'Librarian login'}
    </button>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-navy text-cream">
      <div className="container-kasa flex min-h-[80px] items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-3">
          <img
            src="/kasa.jpg"
            alt=""
            width="48"
            height="48"
            className="h-12 w-12 shrink-0 rounded-full border-2 border-gold bg-white object-cover"
          />
          <span className="flex min-w-0 flex-col">
            <span className="font-serif text-[22px] font-semibold leading-tight">{church.name}</span>
            <span className="text-xs leading-snug text-muted-onNavy">{church.fullName}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {allLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={current === to ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors duration-150 hover:text-gold ${
                current === to ? 'text-gold' : 'text-cream'
              }`}
            >
              {label}
            </Link>
          ))}
          {authButton('inline-flex')}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/40 lg:hidden"
        >
          {open ? <X size={22} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        className={`absolute inset-x-0 top-full max-h-[calc(100vh-80px)] overflow-y-auto border-t border-navy-600 bg-navy shadow-lift transition-all duration-200 ease-out lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="container-kasa flex flex-col py-3">
          {allLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              aria-current={current === to ? 'page' : undefined}
              className={`flex min-h-[48px] items-center text-base font-medium ${current === to ? 'text-gold' : 'text-cream'}`}
            >
              {label}
            </Link>
          ))}
          {authButton('mt-2 flex')}
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
