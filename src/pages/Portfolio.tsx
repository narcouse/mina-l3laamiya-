import Section from '../components/Section';
import { PROJECTS } from '../constants';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Filter } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-navy-dark py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">Our Work</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            A showcase of creativity, technical excellence, and strategic results.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-navy py-10 px-6 border-b border-white/5 sticky top-[80px] z-40 backdrop-blur-md bg-navy/80">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px]">
             <Filter size={14} className="text-gold" /> Filter Projects
           </div>
           <div className="flex flex-wrap justify-center gap-2">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setFilter(cat)}
                 className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${
                   filter === cat 
                   ? 'bg-gold text-navy-dark border-gold shadow-lg shadow-gold/20' 
                   : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
                 }`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>
      </div>

      {/* Grid */}
      <Section className="bg-navy-dark">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-navy rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/5"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={project.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    alt={project.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                    <button className="bg-gold text-navy-dark p-4 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gold font-black uppercase tracking-widest text-[9px] mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium">{project.description}</p>
                  
                  {project.result && (
                    <div className="pt-6 border-t border-white/5">
                       <span className="text-[9px] font-black uppercase text-gray-600 tracking-widest mb-2 block">Key Success Metric</span>
                       <div className="text-gold font-bold text-lg">{project.result}</div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-white tracking-tight">No projects found in this category.</h3>
            <button onClick={() => setFilter('All')} className="mt-4 text-gold font-black text-xs uppercase tracking-widest hover:underline">Show all projects</button>
          </div>
        )}
      </Section>

      {/* Case Study Feature */}
      <Section className="bg-navy border-y border-white/5 py-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Featured Case Study</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-none">The Digital Overhaul of Global Logistics Inc.</h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed font-medium">
              We took a legacy brand and transformed their entire digital infrastructure. From a speed-optimized website to a multi-channel marketing funnel, the results were unprecedented.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12">
               <div>
                 <span className="text-gold text-4xl font-black block mb-1">300%</span>
                 <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">ROI in 6 Months</span>
               </div>
               <div>
                 <span className="text-gold text-4xl font-black block mb-1">0.8s</span>
                 <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Average Load Time</span>
               </div>
            </div>
            <button className="bg-gold text-navy-dark px-10 py-5 rounded-lg font-black hover:scale-105 transition-all shadow-2xl shadow-gold/20">
              Read Detailed Case Study
            </button>
          </div>
          <div className="relative">
             <img 
               src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=800" 
               className="rounded-[40px] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
               alt="Case Study"
               referrerPolicy="no-referrer"
               loading="lazy"
             />
             <div className="absolute top-10 right-10 w-full h-full border-2 border-gold/20 rounded-[40px] z-0 -translate-x-5 translate-y-5" />
          </div>
        </div>
      </Section>
    </div>
  );
}
