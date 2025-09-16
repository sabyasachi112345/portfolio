import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Only scroll to top if not a persistent route like /dashboard
    if (!pathname.startsWith('/dashboard')) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant' // You can change to 'smooth' if needed
      });
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
