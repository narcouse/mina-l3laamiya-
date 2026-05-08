import Section from '../components/Section';
import { SERVICES } from '../constants';
import { Layout, Megaphone, TrendingUp, Award, Smartphone, Search, BarChart, PenTool, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  layout: Layout,
  megaphone: Megaphone,
  'trending-up': TrendingUp,
  award: Award,
};

export default function Services() {
  const detailedServices = [
    {
      ...SERVICES[0],
      features: ['Custom UI/UX Design', 'Full-stack Development', 'E-commerce Integration', 'CMS Solutions'],
      icon: Layout,
      color: 'bg-blue-500',
    },
    {
       ...SERVICES[1],
       features: ['Social Media Mgt', 'Blogging & Copywriting', 'Video Production', 'Email Campaigns'],
       icon: Megaphone,
       color: 'bg-orange-500',
    },
    {
      ...SERVICES[2],
      features: ['Advanced SEO', 'PPC Management', 'Google Analytics 4', 'Conversion Rate Opt'],
      icon: TrendingUp,
      color: 'bg-emerald-500',
    },
    {
       ...SERVICES[3],
       features: ['Visual Identity', 'Brand Guidelines', 'Logo Design', 'Digital Collateral'],
       icon: Award,
       color: 'bg-amber-500',
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-navy-dark py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            Empowering your brand through a comprehensive suite of digital solutions designed for the modern business landscape.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <Section className="bg-navy bg-grid-pattern">
        <div className="space-y-32">
          {detailedServices.map((service, i) => (
            <div key={service.id} className={`grid lg:grid-cols-2 gap-20 items-center ${i % 2 === 1 ? 'direction-rtl' : ''}`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className={`w-20 h-20 ${service.color} rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl`}>
                  <service.icon size={36} />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">{service.title}</h2>
                <p className="text-lg text-gray-400 mb-10 leading-relaxed font-medium">
                  {i === 0 && "We don't just build websites; we create digital experiences that sell. Our team uses the latest frameworks to ensure your site is fast, secure, and perfectly optimized for all devices."}
                  {i === 1 && "Storytelling is at the heart of what we do. We help you find your voice and broadcast it to the world through compelling content that engages and converts your audience."}
                  {i === 2 && "Data-driven decisions are the key to online growth. We analyze every metric to build a strategic roadmap that ensures your marketing budget delivers the highest ROI."}
                  {i === 3 && "Your brand is your promise. We ensure that promise is conveyed clearly through stunning visuals and a cohesive digital presence that builds trust and loyalty."}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-navy-dark p-4 rounded-xl border border-white/5 shadow-inner">
                      <CheckCircle2 size={20} className="text-gold shrink-0" />
                      <span className="font-bold text-sm text-white uppercase tracking-tight">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
                   to="/contact"
                   className="inline-block bg-gold text-navy-dark px-10 py-5 rounded-lg font-black hover:scale-105 transition-all shadow-xl shadow-gold/10"
                >
                   Inquire About {service.title}
                </Link>
              </div>
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img 
                  src={service.image} 
                  className="rounded-[40px] shadow-2xl w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]"
                  alt={service.title}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Secondary Services Grid */}
      <Section className="bg-navy-dark border-y border-white/5">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white tracking-tighter mb-4">Additional Expertise</h2>
            <p className="text-gray-400 font-medium">Specific solutions for complex digital challenges.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Smartphone, title: 'App Development', desc: 'Native and hybrid mobile applications.' },
            { icon: Search, title: 'SEO Audit', desc: 'Comprehensive analysis of your search visibility.' },
            { icon: BarChart, title: 'Data Analysis', desc: 'Complex data visualization and reporting.' },
            { icon: PenTool, title: 'UI/UX Design', desc: 'User-centered design for all interfaces.' },
          ].map((item, i) => (
            <div key={i} className="text-center p-10 bg-navy rounded-2xl border border-white/5 group hover:border-gold/30 transition-all duration-500">
               <div className="w-16 h-16 bg-navy-dark rounded-xl flex items-center justify-center text-gold mb-6 mx-auto group-hover:bg-gold group-hover:text-navy-dark transition-all shadow-inner">
                 <item.icon size={28} />
               </div>
               <h4 className="text-xl font-bold mb-3 text-white">{item.title}</h4>
               <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-navy border-b border-white/5 py-24 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter">Need a Custom Solution?</h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
          If you don't see exactly what you need above, reach out. We specialize in custom solutions for unique business challenges.
        </p>
        <Link
          to="/contact"
          className="bg-gold-gradient text-white px-12 py-5 rounded-lg font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-gold/20"
        >
          Let's Talk Business
        </Link>
      </Section>
    </div>
  );
}
