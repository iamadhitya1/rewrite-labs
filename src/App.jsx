import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import Navbar           from './components/Navbar';
import Footer           from './components/Footer';
import CursorSpotlight  from './components/CursorSpotlight';
import CustomCursor     from './components/CustomCursor';
import Home       from './pages/Home';
import Tools      from './pages/Tools';
import OpenSource from './pages/OpenSource';
import Pricing    from './pages/Pricing';
import Changelog  from './pages/Changelog';
import Manifesto  from './pages/Manifesto';
import Guide      from './pages/Guide';
import About      from './pages/About';
import Legal      from './pages/Legal';
import Account    from './pages/Account';
import Blog       from './pages/Blog';
import BlogPost   from './pages/BlogPost';
import Discover   from './pages/Discover';
import './App.css';

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
// During react-snap prerender, navigator.webdriver is true — skip Clerk to avoid auth errors
const isPrerender = typeof navigator !== 'undefined' && navigator.webdriver;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <CustomCursor />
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
        <Route path="/guide"        element={<Guide />} />
        <Route path="/about"        element={<About />} />
        <Route path="/legal"        element={<Legal />} />
        <Route path="/account"      element={<Account />} />
        <Route path="/blog"         element={<Blog />} />
        <Route path="/blog/:slug"   element={<BlogPost />} />
        <Route path="/discover"     element={<Discover />} />
        <Route path="*"             element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  if (isPrerender) {
    return (
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    );
  }
  return (
    <ClerkProvider publishableKey={CLERK_KEY}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ClerkProvider>
  );
}
