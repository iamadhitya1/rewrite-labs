import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar           from './components/Navbar';
import Footer           from './components/Footer';
import CursorSpotlight  from './components/CursorSpotlight';
import Home       from './pages/Home';
import Tools      from './pages/Tools';
import OpenSource from './pages/OpenSource';
import Pricing    from './pages/Pricing';
import Changelog  from './pages/Changelog';
import Manifesto  from './pages/Manifesto';
import About      from './pages/About';
import Legal      from './pages/Legal';
import Blog       from './pages/Blog';
import BlogPost   from './pages/BlogPost';
import './App.css';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorSpotlight />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/tools"        element={<Tools />} />
        <Route path="/open-source"  element={<OpenSource />} />
        <Route path="/pricing"      element={<Pricing />} />
        <Route path="/changelog"    element={<Changelog />} />
        <Route path="/manifesto"    element={<Manifesto />} />
        <Route path="/about"      element={<About />} />
        <Route path="/legal"      element={<Legal />} />
        <Route path="/blog"       element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        {/* Catch-all → home */}
        <Route path="*"           element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
