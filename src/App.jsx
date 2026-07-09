import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import Navbar           from './components/Navbar';
import Footer           from './components/Footer';
import CursorSpotlight  from './components/CursorSpotlight';
import CustomCursor     from './components/CustomCursor';
import Home       from './pages/Home';
const Tools      = lazy(() => import('./pages/Tools'));
const OpenSource = lazy(() => import('./pages/OpenSource'));
const Pricing    = lazy(() => import('./pages/Pricing'));
const Changelog  = lazy(() => import('./pages/Changelog'));
const Manifesto  = lazy(() => import('./pages/Manifesto'));
const Guide      = lazy(() => import('./pages/Guide'));
const About      = lazy(() => import('./pages/About'));
const Legal      = lazy(() => import('./pages/Legal'));
const Account    = lazy(() => import('./pages/Account'));
const Blog       = lazy(() => import('./pages/Blog'));
const BlogPost   = lazy(() => import('./pages/BlogPost'));
const Discover   = lazy(() => import('./pages/Discover'));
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
      <Suspense fallback={<div className="dark-page" style={{ minHeight: '60vh' }} />}>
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
      </Suspense>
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
