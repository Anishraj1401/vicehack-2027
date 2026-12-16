import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ViceLoader from './components/ui/ViceLoader';
import { DarkModeProvider } from './context/DarkModeContext';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Tracks = lazy(() => import('./pages/Tracks'));
const Eligibility = lazy(() => import('./pages/Eligibility'));
const Schedule = lazy(() => import('./pages/Schedule'));
const Registration = lazy(() => import('./pages/Registration'));
const Prizes = lazy(() => import('./pages/Prizes'));
const Judging = lazy(() => import('./pages/Judging'));
const Team = lazy(() => import('./pages/Team'));
const Sponsors = lazy(() => import('./pages/Sponsors'));
const Venue = lazy(() => import('./pages/Venue'));
const Rules = lazy(() => import('./pages/Rules'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Updates = lazy(() => import('./pages/Updates'));
const PastEditions = lazy(() => import('./pages/PastEditions'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <DarkModeProvider>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<ViceLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/tracks" element={<Tracks />} />
            <Route path="/eligibility" element={<Eligibility />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/prizes" element={<Prizes />} />
            <Route path="/judging" element={<Judging />} />
            <Route path="/team" element={<Team />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/venue" element={<Venue />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/past-editions" element={<PastEditions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </DarkModeProvider>
  );
}
