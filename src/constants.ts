import { NavLink, Service, Stat, Testimonial, BlogPost, Project } from './types';

export const BUSINESS_INFO = {
  name: 'AFNANE LLC',
  address: '1001 S MAIN ST STE 600, KALISPELL, MT 59901',
  domain: 'afnanellc.blog',
  email: 'contact@afnanellc.blog',
  phone: '+1 (406) 555-0123',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=1001%20S%20MAIN%20ST%20STE%20600%20KALISPELL%20MT%2059901',
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Creation',
    description: 'Responsive, SEO-optimized custom websites built for performance and conversions with modern frameworks.',
    icon: 'layout',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    description: 'Strategic content creation, viral social media hooks, and professional blog storytelling for brands.',
    icon: 'megaphone',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'digital-strategy',
    title: 'Digital Strategy',
    description: 'Data-driven SEO, multi-channel PPC campaigns, and comprehensive digital growth roadmaps.',
    icon: 'trending-up',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'branding',
    title: 'Branding & Presence',
    description: 'Premium visual identity systems and digital positioning that commands attention in any market.',
    icon: 'award',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
  },
];

export const SKILLS: Stat[] = [
  { label: 'Web Architecture', value: 95 },
  { label: 'Growth Marketing', value: 88 },
  { label: 'Brand Narratives', value: 92 },
  { label: 'Performance SEO', value: 94 },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO, TechFlow',
    content: 'AFNANE LLC transformed our online presence. Their strategic approach to digital marketing doubled our leads in just three months.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Founder, EcoStep',
    content: 'The custom website they built for us is not only stunning but also incredibly fast. Truly a partner in our growth.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Marketing Director, VibeScale',
    content: 'Their branding expertise gave our company a modern, cohesive identity that resonates perfectly with our target audience.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Retail Dashboard',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'A high-performance analytics dashboard for a global retail brand.',
    result: '45% increase in operational efficiency.',
  },
  {
    id: '2',
    title: 'Luxura Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
    description: 'Premium visual identity for a high-end sustainable cosmetics brand.',
    result: 'Successfully launched across 12 countries.',
  },
  {
    id: '3',
    title: 'Growth Funnel SEO',
    category: 'Digital Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'Advanced search strategy and content ecosystem for a SaaS leader.',
    result: 'Dominated 20+ primary industry keywords.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Next-Gen Web Frameworks',
    excerpt: 'Deep dive into why performance-first architecture is the standard for 2026.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    date: 'May 5, 2026',
    category: 'Web Tech',
  },
  {
    id: '2',
    title: 'Viral Marketing Loops',
    excerpt: 'Building product-led growth strategies that work autonomously.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    date: 'April 28, 2026',
    category: 'Marketing',
  },
  {
    id: '3',
    title: 'Minimalist Branding',
    excerpt: 'How subtraction leads to more powerful digital brand recognition.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
    date: 'April 15, 2026',
    category: 'Design',
  },
];
