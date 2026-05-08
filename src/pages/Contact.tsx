import React, { useState } from 'react';
import Section from '../components/Section';
import { BUSINESS_INFO } from '../constants';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    service: '',
    budget: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! Your message has been sent. We will get back to you shortly.');
    setFormData({ 
      name: '', 
      email: '', 
      phone: '', 
      businessName: '', 
      service: '', 
      budget: '', 
      message: '' 
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-navy-dark py-32 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">Get in Touch</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
              Ready to start your digital journey? We're here to help you scale your business and build your online presence.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] z-0" />
      </section>

      {/* Main Content */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Info Card */}
          <div className="space-y-10">
            <div>
              <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">Contact Details</span>
              <h2 className="text-4xl font-bold text-navy-dark mb-8 tracking-tight">Let's Discuss Your Next Project</h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed font-medium">
                Whether you have a specific project in mind or just want to explore what's possible, our team is ready to listen and guide you.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: MapPin, title: 'Our Office', content: BUSINESS_INFO.address },
                { icon: Phone, title: 'Phone Support', content: BUSINESS_INFO.phone },
                { icon: Mail, title: 'Email Address', content: BUSINESS_INFO.email },
                { icon: Clock, title: 'Business Hours', content: 'Mon - Fri: 9:00 AM - 6:00 PM MST' },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-navy-dark shrink-0 group-hover:bg-gold-gradient group-hover:text-white transition-all duration-300 border border-gray-100 shadow-sm">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1 text-lg">{item.title}</h4>
                    <p className="text-gray-500 font-medium">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-10 rounded-[32px] border border-gray-200 shadow-sm relative overflow-hidden group"
            >
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6 text-gold">
                    <MapPin size={28} />
                    <span className="font-bold uppercase tracking-widest text-xs">Visit Us in Kalispell</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-navy-dark tracking-tight">Visit Us in Kalispell</h3>
                  <p className="text-gray-600 mb-8 font-medium leading-relaxed">
                    AFNANE LLC is proudly based in Kalispell, Montana, providing professional digital solutions for businesses looking to grow online.
                  </p>
                  <a 
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-8 py-4 rounded-xl hover:scale-105 transition-all shadow-lg shadow-gold/20"
                  >
                    Open in Google Maps <ExternalLink size={18} />
                  </a>
               </div>
               <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
            </motion.div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 lg:p-16 rounded-[40px] shadow-sm border border-gray-100">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-navy-dark mb-4 tracking-tight">Send Us a Message</h3>
              <p className="text-gray-500 font-medium">Fill out the form below and we'll get back to you within 24 hours.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all"
                    />
                 </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (406) 555-0123"
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Business Name</label>
                    <input 
                      type="text" 
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="Your Company Inc."
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all"
                    />
                 </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Service Interested In</label>
                  <select 
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all outline-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="web-dev">Web Development</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="branding">Branding & Identity</option>
                    <option value="strategy">Digital Strategy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Project Budget</label>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all outline-none"
                  >
                    <option value="">Select budget range...</option>
                    <option value="1k-5k">$1,000 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k+">$25,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-navy-dark tracking-widest mb-3 ml-1">Your Message</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or inquiry..."
                  className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 h-40 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/5 transition-all resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-navy-dark text-white font-bold py-6 rounded-2xl hover:bg-gold hover:text-navy-dark transition-all shadow-xl shadow-navy-dark/10 flex items-center justify-center gap-3 group"
              >
                Send Message <Send size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section className="bg-navy-dark py-24 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">Ready to Scale Your Brand?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
            Join 150+ businesses that have trusted AFNANE LLC for their digital excellence.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-gold">
              <Globe size={20} />
              <span className="font-bold uppercase tracking-widest text-xs">Global Results</span>
            </div>
            <div className="flex items-center gap-2 text-gold">
              <MessageSquare size={20} />
              <span className="font-bold uppercase tracking-widest text-xs">Montana Based</span>
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
