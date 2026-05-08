import Section from '../components/Section';
import { BLOG_POSTS } from '../constants';
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const categories = ['All', 'Technology', 'Marketing', 'Design', 'Strategy', 'Trends'];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-navy py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">AFNANE Insights</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expert opinions, digital trends, and strategies to help your business thrive online.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <Section className="bg-navy-dark">
        <div className="relative rounded-[40px] overflow-hidden group cursor-pointer shadow-2xl border border-white/5">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-[400px] lg:h-auto overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                alt="Featured post"
                referrerPolicy="no-referrer"
                loading="lazy"
               />
               <div className="absolute inset-0 bg-navy-dark/40" />
            </div>
            <div className="bg-navy p-12 lg:p-20 flex flex-col justify-center border-l border-white/5">
               <span className="inline-block py-1 px-4 rounded-full bg-gold/10 text-gold text-[10px] font-black tracking-widest uppercase mb-6 border border-gold/20 self-start">
                 Featured Article
               </span>
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tighter group-hover:text-gold transition-colors">
                 How Generative AI is Reshaping the Modern Web
               </h2>
               <p className="text-gray-400 text-lg mb-8 leading-relaxed font-medium">
                 The landscape of digital creation is changing faster than ever. In this deep dive, we explore how AI-driven tools are not just augmenting, but fundamentally altering how we build, market, and experience the web.
               </p>
               <div className="flex items-center gap-6 text-gray-500 mb-10 text-xs font-bold uppercase tracking-widest">
                 <div className="flex items-center gap-2"><Calendar size={14} className="text-gold" /> May 8, 2026</div>
                 <div className="flex items-center gap-2"><User size={14} className="text-gold" /> Alex Afnane</div>
               </div>
               <button className="flex items-center gap-3 text-gold font-black text-xl group/btn self-start tracking-tighter">
                 Read Full Article <ArrowRight size={24} className="transition-transform group-hover/btn:translate-x-2" />
               </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Blog Grid with Sidebar */}
      <Section className="bg-navy bg-grid-pattern border-t border-white/5">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="grid md:grid-cols-2 gap-10">
              {BLOG_POSTS.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-navy-dark rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-white/5 group"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <img 
                      src={post.image} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-6 left-6 bg-gold text-navy-dark text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-lg">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">
                      <span className="flex items-center gap-1"><Calendar size={12} className="text-gold" /> {post.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 hover:text-gold transition-colors cursor-pointer leading-tight tracking-tight">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed text-sm font-medium">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog`}
                      className="text-gold text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group/link"
                    >
                      Continue Reading <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Pagination Placeholder */}
            <div className="flex justify-center gap-2 pt-10">
               <button className="w-12 h-12 rounded-lg bg-gold text-navy-dark font-black">1</button>
               <button className="w-12 h-12 rounded-lg bg-white/5 text-gray-400 font-black hover:bg-gold hover:text-navy-dark transition-all border border-white/10">2</button>
               <button className="w-12 h-12 rounded-lg bg-white/5 text-gray-400 font-black hover:bg-gold hover:text-navy-dark transition-all border border-white/10">3</button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Search */}
            <div className="bg-navy-dark p-8 rounded-[32px] shadow-sm border border-white/5">
               <h4 className="text-xl font-bold text-white mb-6 tracking-tight">Search Articles</h4>
               <div className="relative">
                 <input 
                  type="text" 
                  placeholder="Type to search..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white focus:outline-none focus:border-gold transition-colors"
                 />
                 <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
               </div>
            </div>

            {/* Categories */}
            <div className="bg-navy-dark p-8 rounded-[32px] shadow-sm border border-white/5">
               <h4 className="text-xl font-bold text-white mb-6 tracking-tight">Categories</h4>
               <div className="space-y-3">
                 {categories.map((cat) => (
                   <button 
                    key={cat} 
                    className="flex justify-between items-center w-full group py-2 border-b border-white/5 last:border-0"
                   >
                     <span className="font-bold text-gray-400 group-hover:text-gold transition-colors text-sm uppercase tracking-widest">{cat}</span>
                     <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-black text-gray-500 group-hover:bg-gold/10 group-hover:text-gold transition-all">12</span>
                   </button>
                 ))}
               </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gold-gradient p-10 rounded-[32px] text-white relative overflow-hidden shadow-2xl shadow-gold/10">
               <div className="relative z-10">
                 <h4 className="text-2xl font-black mb-4 tracking-tighter leading-none">Stay Ahead of the Curve</h4>
                 <p className="text-white/80 text-sm mb-8 font-medium">Join 5,000+ professionals getting our weekly digital growth insights.</p>
                 <form className="space-y-4">
                    <input 
                      type="email" 
                      placeholder="Email address"
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-4 text-sm focus:outline-none placeholder:text-white/60"
                    />
                    <button className="w-full bg-navy-dark text-white font-black py-4 rounded-xl hover:scale-105 transition-all">
                      Subscribe Now
                    </button>
                 </form>
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
            </div>

            {/* Tag Cloud */}
            <div className="bg-navy-dark p-8 rounded-[32px] shadow-sm border border-white/5">
               <h4 className="text-xl font-bold text-white mb-6 flex gap-2 items-center tracking-tight"><Tag size={20} className="text-gold" /> Popular Tags</h4>
               <div className="flex flex-wrap gap-2">
                 {['React', 'SEO', 'AI', 'UI Design', 'PPC', 'Analytics', 'Startups', 'Branding', 'Headless'].map(tag => (
                   <span key={tag} className="px-3 py-1.5 bg-white/5 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gold/10 hover:text-gold cursor-pointer transition-all border border-white/5">
                     #{tag}
                   </span>
                 ))}
               </div>
            </div>
          </aside>
        </div>
      </Section>
    </div>
  );
}
