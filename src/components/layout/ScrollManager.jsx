import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to an in-page anchor, or to the top when the page changes
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = lastPath.current !== pathname;
    lastPath.current = pathname;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    } else if (pageChanged || pathname === '/') {
      window.scrollTo({ top: 0, behavior: pageChanged ? 'instant' : 'auto' });
    }
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
