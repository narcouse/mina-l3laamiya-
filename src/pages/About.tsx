import Section from '../components/Section';
import { BUSINESS_INFO, SKILLS } from '../constants';
import { Target, Users, Lightbulb, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-navy-dark py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">About AFNANE LLC</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            Driven by innovation and results, we are a digital agency focused on redefining excellence in the digital landscape.
          </p>
        </div>
      </section>

      {/* Mission */}
      <Section className="bg-navy bg-grid-pattern">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
            <h2 className="text-4xl font-bold text-white mb-8 leading-tight">A Mission to Empower Digital Growth</h2>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              AFNANE LLC was founded on the principle that digital excellence should be accessible to every forward-thinking business. From our Montana headquarters, we serve clients globally, bringing a unique blend of creative vision and technical precision to every project.
            </p>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              We don't just build websites; we build ecosystems for growth. Our team of specialists is dedicated to staying ahead of the curve, ensuring our clients always have a competitive edge in the ever-evolving online world.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { count: '150+', label: 'Projects Completed' },
                { count: '50+', label: 'Happy Clients' },
                { count: '10+', label: 'Years Experience' },
                { count: '100%', label: 'Commitment' },
              ].map((stat, i) => (
                <div key={i} className="bg-navy-dark p-6 rounded-2xl border border-white/5 shadow-inner">
                  <span className="block text-3xl font-bold text-gold mb-1">{stat.count}</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[40px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              alt="About AFNANE LLC"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute -bottom-8 -left-8 bg-gold p-8 rounded-full w-40 h-40 flex items-center justify-center text-navy-dark font-black text-center text-xs leading-tight shadow-2xl">
              MONTANA BASED <br/> GLOBAL REACH
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-navy-dark border-y border-white/5">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Values</span>
          <h2 className="text-4xl font-bold text-white tracking-tighter">The Principles That Guide Us</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, title: 'Client First', desc: 'Your goals are our primary focus. We build partnerships based on trust.' },
            { icon: Lightbulb, title: 'Innovation', desc: 'Constantly exploring new technologies to keep you ahead.' },
            { icon: Target, title: 'Precision', desc: 'Meticulous attention to detail in design and development.' },
            { icon: Shield, title: 'Reliability', desc: 'Secure, high-quality solutions that you can depend on.' },
          ].map((value, i) => (
            <div key={i} className="bg-navy p-10 rounded-2xl border border-white/5 hover:border-gold/30 transition-all group shadow-sm">
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-navy-dark transition-all">
                <value.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{value.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Expert Expertise */}
      <Section className="bg-navy">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white tracking-tighter mb-4">Our Expertise</h2>
            <p className="text-gray-400 font-medium">Industry-leading skills refined over a decade of innovation.</p>
          </div>
          <div className="space-y-10">
            {SKILLS.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between mb-3 items-center">
                  <span className="text-lg font-bold text-white">{skill.label}</span>
                  <span className="text-gold font-black text-sm uppercase tracking-widest">{skill.value}%</span>
                </div>
                <div className="h-3 w-full bg-navy-dark rounded-full overflow-hidden p-0.5 border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'circOut' }}
                    className="h-full bg-gold rounded-full shadow-lg shadow-gold/20"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team Intro */}
      <Section className="bg-navy-dark border-t border-white/5">
        <div className="text-center mb-16 px-6">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tighter">Meet the Experts</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-medium">
            Our team is composed of passionate creators, technical wizards, and strategic thinkers.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { name: 'Alex Afnane', role: 'Executive Visionary', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
            { name: 'Sarah Miller', role: 'Head of Development', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
            { name: 'David Jones', role: 'Strategy Director', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div className="relative mb-8 inline-block">
                <img 
                  src={member.img} 
                  className="w-56 h-56 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl border border-white/5 group-hover:border-gold group-hover:scale-[1.02]"
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-2xl bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-1 tracking-tight">{member.name}</h4>
              <p className="text-gold font-bold uppercase tracking-widest text-[10px]">{member.role}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Location */}
      <Section className="bg-navy-dark border-t border-white/5 py-20 pb-0">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Our Location</h2>
            <p className="text-gray-400 text-xl mb-10">
              Proudly operating from the heart of Kalispell, Montana.
            </p>
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 inline-block">
              <p className="text-white font-bold text-lg">{BUSINESS_INFO.address}</p>
            </div>
        </div>
      </Section>
    </div>
  );
}
