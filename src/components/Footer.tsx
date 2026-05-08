import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-white border-t border-white/5 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        <div className="flex flex-wrap justify-center md:justify-start gap-8 items-center">
          {[
            { num: '01', label: 'Discovery' },
            { num: '02', label: 'Strategy' },
            { num: '03', label: 'Design' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-6">
              <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-[10px] font-bold text-gold">{step.num}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">{step.label}</span>
              </div>
              {i < 2 && <div className="hidden sm:block w-8 h-px bg-white/10" />}
            </div>
          ))}
        </div>
        
        <div className="text-[11px] text-gray-500 font-medium tracking-tight text-center md:text-right">
          {BUSINESS_INFO.address} | <span className="text-gold">{BUSINESS_INFO.domain}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-lg font-bold tracking-tighter">AFNANE <span className="text-gold">LLC</span></Link>
          <div className="flex space-x-6 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
        </p>
        <button
          onClick={scrollToTop}
          className="bg-white/5 p-3 rounded-lg hover:bg-gold hover:text-navy-dark transition-all text-gray-400 group border border-white/5"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
