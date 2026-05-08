import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS, BUSINESS_INFO } from '../constants';
import { cn } from '../lib/utils';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 h-20 flex items-center',
        isScrolled ? 'bg-navy-dark/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      )}
    >
      <div className="w-full flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center gap-3 group"
          id="logo-link"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-gold to-gold-light rounded-md flex items-center justify-center font-bold text-navy-dark transition-transform group-hover:scale-105">A</div>
          <span className="text-xl font-bold tracking-tight text-white uppercase">
            AFNANE <span className="text-gold">LLC</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium transition-all hover:text-gold relative',
                location.pathname === link.href ? 'text-gold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-px after:bg-gold' : 'text-gray-300'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-gold-gradient text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-gold/20 transition-all flex items-center group"
          >
            Start Your Project
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-navy"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl md:hidden border-t"
          >
            <div className="flex flex-col p-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'text-lg font-medium py-2 border-b border-gray-100',
                    location.pathname === link.href ? 'text-gold' : 'text-navy'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-navy text-white px-6 py-4 rounded-xl text-center font-bold"
              >
                Start Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
