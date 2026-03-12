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
  ChevronDown,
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

// --- Custom Components ---

function CustomSelect({ options, value, onChange, label }: { options: string[], value: string, onChange: (val: string) => void, label: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-2 relative" ref={containerRef}>
      <label className="text-xs font-bold uppercase tracking-widest text-white/40">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-5 text-white focus:border-secondary transition-all cursor-pointer flex justify-between items-center group hover:bg-white/10"
      >
        <span className={value ? "text-white" : "text-white/20"}>{value || "Select event type"}</span>
        <ChevronDown size={18} className={`transition-transform duration-300 text-secondary ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute z-[70] w-full mt-2 bg-[#002D28] border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2">
          {options.map((option) => (
            <div 
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`px-5 py-4 hover:bg-secondary hover:text-primary transition-colors cursor-pointer text-sm font-medium ${value === option ? 'bg-secondary/10 text-secondary' : 'text-white/70'}`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AutoScrollTestimonial({ t, isActive }: { t: any, isActive: boolean }) {
  return (
    <div 
      className={`absolute inset-0 transition-all duration-1000 flex flex-col justify-center
        ${isActive ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : 'opacity-0 translate-y-12 lg:translate-x-0 translate-x-12 scale-95 pointer-events-none'}`}
    >
      <div className="bg-[#002D28] p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative group hover:border-secondary/30 transition-colors h-full flex flex-col justify-center">
        <Quote size={80} className="absolute top-8 right-10 text-accent/5 transition-colors" />
        <div className="flex gap-1 text-secondary mb-8">
          {[1, 2, 3, 4, 5].map(n => <Star key={n} size={18} fill="currentColor" />)}
        </div>
        <p className="text-xl md:text-3xl font-light italic leading-relaxed text-white/90 mb-10 relative z-10 font-heading">
          "{t.text}"
        </p>
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary font-black text-xl shadow-lg shadow-secondary/20 shrink-0">
            {t.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-lg md:text-xl text-white tracking-tight">{t.name}</h4>
            <p className="text-secondary text-xs md:text-sm uppercase tracking-[0.2em] font-bold mt-1">{t.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsSlider({ stats }: { stats: any[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.length]);

  return (
    <div className="relative h-40 sm:h-auto overflow-hidden">
      {/* Desktop Grid (Static Row) */}
      <div className="hidden sm:grid grid-cols-3 gap-12 text-center">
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

      {/* Mobile Slider (One at a time) */}
      <div className="sm:hidden relative h-full flex items-center justify-center">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700
              ${i === activeIndex ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
              {stat.icon}
            </div>
            <p className="text-4xl font-black text-primary tracking-tighter">{stat.number}</p>
            <p className="text-primary/60 font-bold uppercase tracking-widest text-[10px] mt-1">{stat.label}</p>
          </div>
        ))}
        {/* Progress Dots */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
          {stats.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === activeIndex ? 'w-4 bg-primary' : 'w-1.5 bg-primary/20'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TestimonialSlider() {
  const testimonials = [
    { name: "Mrs. Adekunle", text: "The ushers were the highlight of our reception—professional, graceful, and absolutely essential to our peace of mind.", role: "High-Profile Bride" },
    { name: "Tunde O.", text: "Flawless D-Day coordination. Everything happened exactly on schedule, allowing us to fully enjoy every single moment.", role: "Corporate Client" },
    { name: "Sola Bakare", text: "I've never seen coordination so tight. They managed 500+ guests without a single hitch. Incredible team.", role: "Event Host" },
    { name: "Dr. Ifeoma", text: "El-Olam doesn't just provide ushers; they provide an atmosphere of luxury and order that is rare to find.", role: "Wedding Planner" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  return (
    <div 
      className="relative h-[450px] md:h-[500px] w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-full w-full">
        {testimonials.map((t, i) => (
          <AutoScrollTestimonial key={i} t={t} isActive={i === activeIndex} />
        ))}
      </div>
      
      {/* Navigation Dots */}
      <div className="absolute -bottom-16 left-0 flex gap-3">
        {testimonials.map((_, i) => (
          <button 
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 transition-all duration-500 rounded-full ${i === activeIndex ? 'w-12 bg-secondary' : 'w-4 bg-white/20 hover:bg-white/40'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [eventType, setEventType] = useState("Wedding Celebration");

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
    "/event_coordination.png",
    "/hostess_uniform.png",
    "https://images.unsplash.com/photo-1622988766425-8ecbae9cef6c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1712903276180-eda90d32c182?auto=format&fit=crop&w=800&q=80",
    "/corporate_gala_night.png",
    "/luxury_wedding_decor.png",
    "https://images.unsplash.com/photo-1769596722510-b92780d03424?auto=format&fit=crop&w=800&q=80",
    "/usher_team_entrance.png",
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
        <div className="max-w-7xl mx-auto px-6">
          <StatsSlider stats={stats} />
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
      <section ref={testimonialsSR.ref} className="py-32 bg-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left side - Header */}
            <div className="lg:w-[40%] lg:sticky lg:top-32 h-fit">
              <div className={`transition-all duration-1000 ${testimonialsSR.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <span className="text-secondary font-bold tracking-[0.3em] text-xs uppercase mb-6 block">Testimonials</span>
                <h2 className="font-heading text-5xl md:text-7xl font-bold mb-8 leading-[1.1] text-white">
                  The Voices of <span className="text-secondary italic">Excellence.</span>
                </h2>
                <div className="w-20 h-1.5 bg-secondary mb-10 rounded-full" />
                <p className="text-white/50 text-xl leading-relaxed max-w-md mb-12">
                  Hear from the hosts and celebrants who experienced the El-Olam touch across Lagos and beyond.
                </p>
                
                <div className="flex flex-wrap gap-8 items-center mt-auto">
                  <div className="flex flex-col">
                    <p className="text-4xl font-bold font-heading text-white">4.9/5</p>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mt-1">Average Rating</p>
                  </div>
                  <div className="h-12 w-px bg-white/10 hidden sm:block" />
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-[#002D28] bg-secondary flex items-center justify-center text-[#002D28] font-bold text-xs">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Auto-Scrolling Slider */}
            <div className="lg:w-[60%] lg:py-10">
              <TestimonialSlider />
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" ref={contactSR.ref} className="py-32 relative overflow-hidden bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#002D28] rounded-[4rem] overflow-hidden shadow-2xl border border-white/5 relative group">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/[0.02] skew-x-12 translate-x-32 group-hover:bg-secondary/[0.04] transition-all duration-700" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
            
            <div className="grid lg:grid-cols-2 relative z-10">
              {/* Left Column: Info */}
              <div className="p-8 md:p-20 lg:border-r border-white/5">
                <div className="max-w-md">
                  <span className="text-secondary font-bold tracking-[0.3em] text-xs uppercase mb-4 md:mb-6 block">Get In Touch</span>
                  <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 md:mb-8 text-white leading-tight">Secure Your <span className="text-secondary italic">Date.</span></h2>
                  <p className="text-white/50 text-lg mb-12 leading-relaxed">
                    Our calendar for premium coordination fills up months in advance. Contact us today to begin your journey toward a flawless event.
                  </p>
                  
                  <div className="space-y-6 md:space-y-10">
                    {[
                      { icon: <Phone size={20} />, label: "Call / WhatsApp", value: contact.whatsapp },
                      { icon: <Instagram size={20} />, label: "Instagram", value: contact.instagram },
                      { icon: <MapPin size={20} />, label: "Location", value: contact.address }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 md:gap-8 group/item">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 flex items-center justify-center text-secondary shrink-0 group-hover/item:bg-secondary group-hover/item:text-primary transition-all duration-500">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold mb-0.5 md:mb-1">{item.label}</p>
                          <p className="text-lg md:text-xl font-bold text-white group-hover/item:text-secondary transition-colors line-clamp-1">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="bg-white/[0.02] p-8 md:p-20 backdrop-blur-3xl relative">
                {formSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in zoom-in-95 duration-500">
                    <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-8 animate-pulse">
                      <Sparkles size={48} />
                    </div>
                    <h3 className="text-4xl font-heading font-bold mb-4 text-white">Inquiry Sent!</h3>
                    <p className="text-white/50 text-lg">Expect a call from our lead coordinator shortly.</p>
                    <button 
                      onClick={() => setFormSubmitted(false)} 
                      className="mt-10 text-secondary font-bold text-sm tracking-widest uppercase hover:underline underline-offset-8 transition-all"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                        <input type="text" required placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-5 text-white placeholder:text-white/10 focus:outline-none focus:border-secondary transition-all focus:bg-white/10" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Phone Number</label>
                        <input type="tel" required placeholder="0803..." className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-5 text-white placeholder:text-white/10 focus:outline-none focus:border-secondary transition-all focus:bg-white/10" />
                      </div>
                    </div>
                    
                    <CustomSelect 
                      label="Event Type" 
                      options={["Wedding Celebration", "Corporate Gala", "Social Gathering", "Private Dinner", "Other Luxury Event"]}
                      value={eventType}
                      onChange={setEventType}
                    />
                    
                    <div className="space-y-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Project Brief</label>
                      <textarea rows={4} required placeholder="Tell us about your vision..." className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-5 text-white placeholder:text-white/10 focus:outline-none focus:border-secondary transition-all focus:bg-white/10 resize-none"></textarea>
                    </div>
                    
                    <button type="submit" className="w-full bg-secondary text-primary py-5 md:py-6 rounded-2xl font-black text-base md:text-lg hover:brightness-110 transition-all flex items-center justify-center gap-3 shadow-xl shadow-secondary/10 group">
                      INITIATE COORDINATION 
                      <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300 shrink-0" />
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