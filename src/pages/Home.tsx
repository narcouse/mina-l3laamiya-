import { motion } from 'motion/react';
import { ArrowRight, Layout, Megaphone, TrendingUp, Award, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import { SERVICES, TESTIMONIALS, PROJECTS, BLOG_POSTS, SKILLS, BUSINESS_INFO } from '../constants';
import { cn } from '../lib/utils';

export default function Home() {
  const iconMap: Record<string, any> = {
    layout: Layout,
    megaphone: Megaphone,
    'trending-up': TrendingUp,
    award: Award,
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center px-6 md:px-12 overflow-hidden bg-navy-dark">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1920"
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Hero background"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-4xl grid lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest text-gold mb-6">
                Modern Digital Agency
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 tracking-tighter">
                Delivering <br/><span className="text-gradient">Digital Excellence</span> <br/>for Your Brand
              </h1>
              <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
                AFNANE LLC specializes in building custom websites and innovative marketing strategies designed to elevate your business.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="px-10 py-4 bg-gold text-navy-dark font-black rounded-lg shadow-2xl shadow-gold/20 hover:scale-105 transition-all"
                >
                  Start Your Project
                </Link>
                <a
                  href="#services"
                  className="px-10 py-4 border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-all"
                >
                  Our Services
                </a>
              </div>
            </motion.div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 flex-col gap-6 justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl w-56 transform hover:translate-x-2 transition-transform"
            >
              <div className="text-gold text-3xl font-black">98%</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl w-56 ml-12 transform hover:translate-x-2 transition-transform"
            >
              <div className="text-gold text-3xl font-black">150+</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Projects Delivered</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <Section id="services" className="bg-navy bg-grid-pattern border-y border-white/5">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 px-0">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-3">Core Solutions</h2>
            <div className="w-16 h-1.5 bg-gold rounded-full" />
          </div>
          <p className="text-sm text-gray-400 max-w-xs md:text-right mt-6 md:mt-0 font-medium">
            Expertise across the entire digital lifecycle, from conception to conversion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-navy-dark p-8 rounded-2xl border border-white/5 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform shadow-inner">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="text-gold text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group/btn"
                >
                  Read More <ArrowRight size={12} className="transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-navy-dark border-t border-white/5 text-white">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4 block">Strategic Advantage</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight tracking-tighter">
              A Partner Committed to Your Exponential Growth
            </h2>
            <div className="space-y-8">
              {[
                { title: 'Creative Innovation', desc: 'Thinking outside the box to deliver unique solutions that disrupt.' },
                { title: 'Custom Architecture', desc: 'Tailored strategies that fit your specific business needs perfectly.' },
                { title: 'Modern Tech Stack', desc: 'Using the latest performance-first technologies for max speed.' },
                { title: 'Dedicated Support', desc: 'We are here for you long after the initial project is launched.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 text-gold border border-white/5 group hover:bg-gold-gradient hover:text-white transition-all shadow-inner">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2 tracking-tight">{item.title}</h4>
                    <p className="text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex mt-12 bg-gold-gradient text-white px-10 py-5 rounded-xl font-black hover:scale-105 transition-all shadow-2xl shadow-gold/20"
            >
              Discover Our Full Story
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
              className="rounded-[40px] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]"
              alt="Professional Business Meeting"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
      </Section>

      {/* Portfolio Grid */}
      <Section className="bg-white border-y border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 px-0">
          <div className="max-w-2xl">
            <span className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4 block">Proven Results</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-dark tracking-tighter leading-none">Exceptional Projects Crafted with Precision</h2>
          </div>
          <Link
            to="/portfolio"
            className="bg-navy-dark text-white px-10 py-5 rounded-xl font-bold hover:bg-gold hover:text-navy-dark transition-all shadow-xl shadow-navy-dark/10"
          >
            View Full Portfolio
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-[32px] shadow-sm hover:shadow-2xl transition-all border border-gray-100"
            >
              <img
                src={project.image}
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                alt={project.title}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end backdrop-blur-[2px]">
                <span className="text-gold font-black uppercase tracking-widest text-[9px] mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 font-medium">{project.description}</p>
                {project.result && (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <span className="text-gold font-black block text-[9px] uppercase tracking-widest mb-1">Key Success Metric</span>
                    <span className="text-white text-base font-bold tracking-tight">{project.result}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-gray-50 overflow-hidden border-b border-gray-100">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4 block">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-dark mb-6 tracking-tighter">What Our Clients Say</h2>
        </div>

        <div className="flex overflow-hidden relative">
          <div className="flex animate-scroll hover:[animation-play-state:paused] space-x-8">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, i) => (
              <div
                key={i}
                className="w-[400px] bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 flex flex-col h-full shrink-0"
              >
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 leading-relaxed text-lg flex-grow font-medium">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    className="w-14 h-14 rounded-full border-2 border-gray-100 object-cover"
                    alt={testimonial.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-bold text-navy-dark">{testimonial.name}</h4>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Process Section */}
      <Section className="bg-white">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Our Seamless Process</h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {[
              { num: '01', title: 'Discovery', desc: 'Understanding your goals and target audience.' },
              { num: '02', title: 'Strategy', desc: 'Crafting a roadmap for digital success.' },
              { num: '03', title: 'Development', desc: 'Building and coding with precision.' },
              { num: '04', title: 'Testing', desc: 'Ensuring everything is perfect and bug-free.' },
              { num: '05', title: 'Growth', desc: 'Continuous marketing and optimization.' },
            ].map((step, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-20 h-20 bg-white border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-navy">{step.num}</span>
                </div>
                <h4 className="font-bold text-xl mb-3 text-navy">{step.title}</h4>
                <p className="text-sm text-gray-500 max-w-[200px] mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Blog Highlights */}
      <Section className="bg-gray-50 border-t border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 px-0">
          <div className="max-w-2xl">
            <span className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4 block">Knowledge Hub</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-dark tracking-tighter leading-none">Insights for the Digital Future</h2>
          </div>
          <Link
            to="/blog"
            className="text-navy-dark font-black text-xs uppercase tracking-widest hover:text-gold flex items-center gap-2 transition-all"
          >
            Read All Articles <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 group"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={post.image}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-gold text-navy-dark text-[9px] font-black uppercase px-2.5 py-1.5 rounded-lg shadow-lg">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">{post.date}</span>
                <h3 className="text-xl font-bold text-navy-dark mb-4 hover:text-gold transition-colors cursor-pointer tracking-tight leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 font-medium">{post.excerpt}</p>
                <Link
                  to="/blog"
                  className="text-navy-dark font-black text-[10px] uppercase tracking-widest inline-flex items-center gap-1 hover:gap-3 transition-all"
                >
                  Read More <ArrowRight size={14} className="text-gold" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-navy py-32">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
              Ready to Build Your <span className="text-gold italic underline decoration-white/20 underline-offset-8">Digital Future?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Partner with AFNANE LLC today and experience the difference of a results-driven digital agency. Let's create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="bg-gold text-navy px-12 py-5 rounded-full font-extrabold text-xl hover:bg-white transition-all shadow-2xl shadow-gold/20 transform hover:-translate-y-1"
              >
                Contact Us Today
              </Link>
              <Link
                to="/services"
                className="bg-navy border border-white/20 text-white px-12 py-5 rounded-full font-extrabold text-xl hover:bg-white/10 transition-all"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 2)); }
        }
        .animate-scroll {
          display: flex;
          width: fit-content;
          animation: scroll 40s linear infinite;
        }
      `}} />
    </>
  );
}
