'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  UserCheck, 
  Clock, 
  Link as LinkIcon, 
  Sparkles, 
  Trophy, 
  ArrowRight, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  Star, 
  Quote, 
  ImageOff,
  ChevronRight,
  Zap
} from 'lucide-react';

// --- Types ---
interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fallbackClassName?: string;
}

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: SafeImageProps) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-primary/40 to-accent/10 ${fallbackClassName || className || ''}`}>
        <ImageOff size={32} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const useScrollReveal = () => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset';
  }, [menuOpen]);

  const brand = {
    name: "El-Olam Ushers & Events",
    tagline: "Seamless Coordination for Unforgettable Moments",
    description: "Curating exquisite, flawlessly executed events in Lagos. From corporate galas to lavish social gatherings, we provide the touch of luxury and precision required for moments that matter.",
    industry: "services",
    region: "nigeria",
    currency: "₦"
  };

  const contact = {
    whatsapp: "08031137655",
    instagram: "@elolamevents",
    email: "elolamevents@gmail.com",
    address: "Gbagada, Lagos, Nigeria"
  };

  const images = [
    "https://images.unsplash.com/photo-1712903276023-f969c7a890bf?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1712903276004-ea6b4a916abe?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1712903276040-c99b32a057eb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1622988766425-8ecbae9cef6c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1712903276180-eda90d32c182?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1712903276003-b814091e7770?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1703300450387-047da16a89c4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1769596722510-b92780d03424?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1712903276879-9de15f1b9e81?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1712903276173-c6e36c3b8a97?auto=format&fit=crop&w=800&q=80"
  ];

  const features = [
    { 
      title: "Impeccable Presentation", 
      description: "Our team is trained in five-star service standards, ensuring every guest interaction reflects your event's prestige.", 
      icon: <UserCheck size={28} /> 
    },
    { 
      title: "Flawless Execution", 
      description: "Detailed timelines and proactive problem-solving ensure your event flows seamlessly from start to finish.", 
      icon: <Clock size={28} /> 
    },
    { 
      title: "Curated Network", 
      description: "Leverage our trusted network of premium vendors, saving you time and guaranteeing quality across all services.", 
      icon: <LinkIcon size={28} /> 
    }
  ];

  const products = [
    { 
      name: "Premium Usher Service", 
      description: "Professional, impeccably trained hostesses and ushers for corporate or social events.", 
      price: "₦45,000",
      image: images[2]
    },
    { 
      name: "D-Day Coordination", 
      description: "Full-day on-site management, timeline execution, and troubleshooting for a stress-free wedding finale.", 
      price: "₦150,000",
      image: images[3]
    },
    { 
      name: "Full Event Planning", 
      description: "Concept development, budget management, venue scouting, and end-to-end execution.", 
      price: "₦350,000",
      image: images[4]
    }
  ];

  const stats = [
    { number: "100+", label: "Events Coordinated", icon: <Sparkles size={20} /> },
    { number: "50+", label: "Vendor Partners", icon: <LinkIcon size={20} /> },
    { number: "5 Yrs", label: "Pure Excellence", icon: <Trophy size={20} /> }
  ];

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const heroSR = useScrollReveal();
  const featuresSR = useScrollReveal();
  const productsSR = useScrollReveal();
  const aboutSR = useScrollReveal();
  const portfolioSR = useScrollReveal();
  const testimonialsSR = useScrollReveal();
  const contactSR = useScrollReveal();

  return (
    <main className="relative">
      {/* --- Navbar --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#002D28]/90 backdrop-blur-xl shadow-lg border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="text-primary font-black text-xl leading-none">E</span>
            </div>
            <span className="font-heading font-bold text-white text-xl tracking-tight hidden sm:block">
              EL-OLAM
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-white/70 hover:text-secondary text-sm font-medium tracking-wide transition-colors">
                {link.name.toUpperCase()}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden sm:inline-flex bg-secondary text-primary px-6 py-2.5 rounded-full font-bold text-sm hover:brightness-110 transition-all shadow-lg hover:shadow-secondary/20">
              BOOK NOW
            </a>
            <button onClick={() => setMenuOpen(true)} className="p-2 text-white md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* --- Mobile Sidebar --- */}
      <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary p-8 transition-transform duration-500 flex flex-col ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-end mb-12">
            <button onClick={() => setMenuOpen(false)} className="p-2 text-secondary">
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="text-3xl font-heading font-bold text-white border-b border-white/10 pb-4">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-8 bg-secondary text-primary py-4 rounded-xl font-bold text-center text-lg">
              Book Your Event
            </a>
          </div>
        </div>
      </div>

      {/* --- Hero Section --- */}
      <section id="home" ref={heroSR.ref} className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage src={images[0]} alt="Hero Background" fill className="object-cover opacity-30 grayscale-[50%]" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#002D28] via-[#002D28]/70 to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />
        </div>

        <div className={`relative z-10 max-w-7xl mx-auto w-full transition-all duration-1000 ${heroSR.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="max-w-4xl">
            <h1 className="font-heading text-6xl md:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-8">
              Your Vision, Perfectly <span className="text-secondary">Orchestrated.</span>
            </h1>
            <p className="text-white/70 text-xl md:text-2xl max-w-2xl leading-relaxed mb-12">
              El-Olam brings <span className="text-secondary font-semibold italic">Premium Lagos Event Luxe</span> to life with unmatched coordination and elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#contact" className="bg-secondary text-primary px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:brightness-110 hover:scale-105 transition-all animate-glow">
                Book Your Event <ChevronRight size={20} />
              </a>
              <a href="#services" className="border border-white/20 text-white backdrop-blur-md px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section id="services" ref={featuresSR.ref} className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${featuresSR.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">The Coordination Suite</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">Bespoke services designed for seamless, high-end event delivery in the heart of Lagos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`group p-10 rounded-3xl bg-[#002D28] border border-white/5 hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center transition-all duration-1000`}
                style={{ transitionDelay: `${idx * 150}ms`, opacity: featuresSR.isVisible ? 1 : 0, transform: featuresSR.isVisible ? 'translateY(0)' : 'translateY(40px)' }}
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 text-secondary group-hover:scale-110 group-hover:bg-accent transition-all">
                  {feature.icon}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Stat Strip Divider --- */}
      <div className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                {stat.icon}
              </div>
              <p className="text-5xl font-black text-primary tracking-tighter">{stat.number}</p>
              <p className="text-primary/70 font-bold uppercase tracking-widest text-xs mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- Products Section --- */}
      <section id="products" ref={productsSR.ref} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex flex-col md:flex-row justify-between items-end mb-16 gap-6 transition-all duration-1000 ${productsSR.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">Signature Offerings</h2>
              <p className="text-white/60 text-lg max-w-xl">Packages tailored to bring luxury and order to your most important days.</p>
            </div>
            <a href="#contact" className="text-secondary font-bold flex items-center gap-2 group">
              VIEW ALL PACKAGES <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <div 
                key={idx} 
                className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-secondary/30 transition-all duration-500 flex flex-col"
                style={{ transitionDelay: `${idx * 100}ms`, opacity: productsSR.isVisible ? 1 : 0, transform: productsSR.isVisible ? 'scale(1)' : 'scale(0.9)' }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SafeImage src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002D28] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6 right-6">
                     <span className="bg-secondary text-primary text-xs font-black px-3 py-1 rounded-full tracking-widest uppercase">Premium</span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-secondary transition-colors">{product.name}</h3>
                  <p className="text-white/60 text-sm mb-6 flex-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-bold text-secondary font-heading">{product.price}</span>
                    <a href="#contact" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-all">
                      <ChevronRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" ref={aboutSR.ref} className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className={`relative transition-all duration-1000 ${aboutSR.isVisible ? 'opacity-100 -translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <SafeImage src={images[1]} alt="About El-Olam" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent rounded-3xl p-8 flex flex-col justify-center items-center text-center shadow-xl rotate-3 hidden lg:flex">
              <Zap size={40} className="text-white mb-2" />
              <p className="text-white font-bold text-sm uppercase tracking-tighter leading-tight">Elite Lagos Service Standards</p>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${aboutSR.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8">Crafting Unforgettable Moments</h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>At El-Olam, we believe an event is more than a gathering—it's a legacy. Our commitment to detail, refined aesthetic, and flawless execution ensures every moment aligns with your vision.</p>
              <p>Based in the heart of Lagos, we set the standard for event luxury, ensuring your day is handled with the "Sharp Coordination" we are famous for.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-heading font-bold text-secondary">Lagos</p>
                <p className="text-sm uppercase tracking-widest text-white/40 mt-1">Primary Base</p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-secondary">24/7</p>
                <p className="text-sm uppercase tracking-widest text-white/40 mt-1">Coordination</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Portfolio Gallery --- */}
      <section id="portfolio" ref={portfolioSR.ref} className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">Event Portfolio</h2>
            <p className="text-white/60 text-lg">A glimpse into the curated elegance we bring to every celebration.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[images[5], images[6], images[7], images[8], images[9], images[2], images[3], images[4]].map((img, i) => (
              <div 
                key={i} 
                className="group relative aspect-square overflow-hidden rounded-2xl transition-all duration-1000"
                style={{ transitionDelay: `${i * 100}ms`, opacity: portfolioSR.isVisible ? 1 : 0, transform: portfolioSR.isVisible ? 'translateY(0)' : 'translateY(20px)' }}
              >
                <SafeImage src={img} alt={`Gallery ${i}`} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110" />
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Sparkles className="text-white" size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section ref={testimonialsSR.ref} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">Client Acclaim</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Mrs. Adekunle", text: "The ushers were the highlight of our reception—professional, graceful, and absolutely essential.", role: "Bride" },
              { name: "Tunde O.", text: "Flawless D-Day coordination. Everything happened exactly on schedule, allowing us to fully enjoy the day.", role: "Corporate Client" }
            ].map((t, i) => (
              <div 
                key={i} 
                className={`bg-white/5 p-10 rounded-3xl border border-white/10 relative transition-all duration-1000 ${testimonialsSR.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <Quote size={60} className="absolute top-6 right-6 text-accent/10" />
                <div className="flex gap-1 text-secondary mb-6">
                  {[1,2,3,4,5].map(n => <Star key={n} size={16} fill="currentColor" />)}
                </div>
                <p className="text-xl italic leading-relaxed text-white/80 mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-black">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-accent text-sm uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" ref={contactSR.ref} className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-primary rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 skew-x-12 translate-x-20" />
            
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <h2 className="font-heading text-5xl md:text-6xl font-bold mb-6">Secure Your Date</h2>
                <p className="text-white/60 text-lg mb-12">Availability for premium coordination fills quickly. Contact us today to discuss your next luxury event.</p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-secondary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-widest text-white/40 mb-1">Call / WhatsApp</p>
                      <p className="text-xl font-bold">{contact.whatsapp}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-secondary shrink-0">
                      <Instagram size={24} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-widest text-white/40 mb-1">Instagram</p>
                      <p className="text-xl font-bold">{contact.instagram}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-secondary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-widest text-white/40 mb-1">Our Location</p>
                      <p className="text-xl font-bold">{contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-12 lg:p-20 backdrop-blur-md">
                {formSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center animate-scaleIn">
                    <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-primary mb-6">
                      <Sparkles size={40} />
                    </div>
                    <h3 className="text-3xl font-heading font-bold mb-4">Message Received!</h3>
                    <p className="text-white/60">We will reach out shortly to begin planning your masterpiece.</p>
                    <button onClick={() => setFormSubmitted(false)} className="mt-8 text-secondary font-bold underline underline-offset-4">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                        <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                        <input type="tel" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Event Type</label>
                      <select required className="w-full bg-[#002D28] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors appearance-none">
                        <option>Wedding Celebration</option>
                        <option>Corporate Gala</option>
                        <option>Social Gathering</option>
                        <option>Other Event</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                      <textarea rows={4} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-secondary text-primary py-5 rounded-xl font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 group">
                      HIRE USHERS & PLANNERS <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-black py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <a href="#home" className="flex items-center gap-2 mb-8 group">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                  <span className="text-primary font-black text-xl leading-none">E</span>
                </div>
                <span className="font-heading font-bold text-white text-2xl tracking-tight">
                  EL-OLAM
                </span>
              </a>
              <p className="text-white/40 text-lg max-w-sm mb-8 leading-relaxed">
                Setting the benchmark for premium event coordination and usher services in Nigeria since 2019.
              </p>
              <div className="flex gap-4">
                <a href={`https://instagram.com/${contact.instagram}`} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all">
                  <Instagram size={20} />
                </a>
                <a href={`mailto:${contact.email}`} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-8 uppercase tracking-widest text-sm">Navigation</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/40 hover:text-secondary transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-8 uppercase tracking-widest text-sm">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-white/40 hover:text-secondary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-white/40 hover:text-secondary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-white/40 hover:text-secondary transition-colors">Booking Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-sm">
            <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
            <p className="font-medium tracking-wide">SHARP COORDINATION ACROSS NIGERIA</p>
          </div>
        </div>
      </footer>
    </main>
  );
}