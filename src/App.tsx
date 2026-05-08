import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

export default function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<PageTransition key="home"><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition key="about"><About /></PageTransition>} />
            <Route path="/services" element={<PageTransition key="services"><Services /></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition key="portfolio"><Portfolio /></PageTransition>} />
            <Route path="/blog" element={<PageTransition key="blog"><Blog /></PageTransition>} />
            <Route path="/contact" element={<PageTransition key="contact"><Contact /></PageTransition>} />
            <Route path="/privacy" element={<PageTransition key="privacy"><Privacy /></PageTransition>} />
            <Route path="/terms" element={<PageTransition key="terms"><Terms /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function PageTransition({ children }: { children: React.ReactNode; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
