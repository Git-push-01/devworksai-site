import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle';
import Landing from './pages/Landing';
import WebSite from './pages/WebSite';
import Pharma from './pages/Pharma';

// Scrolls to the #hash target after navigation, or to the top on a new route.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/web" element={<WebSite />} />
        <Route path="/pharma" element={<Pharma />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
