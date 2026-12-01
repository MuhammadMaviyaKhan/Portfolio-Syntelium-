import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { NetworkProvider } from './context/NetworkContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { PresentationPage } from './pages/PresentationPage';

function AppLayout() {
  const location = useLocation();
  const isPresentation = location.pathname === '/presentation';

  return (
    <div className="min-h-screen bg-[#030C27] text-white flex flex-col">
      {!isPresentation && <Navbar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="/presentation" element={<PresentationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      {!isPresentation && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <NetworkProvider>
          <BrowserRouter>
            <AppLayout />
          </BrowserRouter>
        </NetworkProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
