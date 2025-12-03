
import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, MapPin, Phone, Mail, Linkedin, Instagram, ChevronDown, Package, Layers, Truck, Factory, Leaf, ArrowLeft, Eye, Users, Target, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MegaMenu from './MegaMenu';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { 
    label: 'Products', 
    path: '/products',
    children: [
      { label: 'Coir Fibre', desc: 'Premium A-Grade Bales', path: '/products', icon: Layers },
      { label: 'Cocopeat', desc: 'Low & High EC Blocks', path: '/products', icon: Leaf },
      { label: 'Grow Bags', desc: 'Greenhouse Farming', path: '/products', icon: Package },
      { label: 'Coir Discs', desc: 'Seed Starters', path: '/products', icon: Leaf },
    ]
  },
  { 
    label: 'Infrastructure', 
    path: '/infrastructure',
    children: [
      { label: 'Sourcing', desc: '7-Acre Facility', path: '/infrastructure', icon: Factory },
      { label: 'Processing', desc: 'Automated Screening', path: '/infrastructure', icon: Layers },
      { label: 'Baling', desc: 'Hydraulic Compression', path: '/infrastructure', icon: Package },
      { label: 'Logistics', desc: 'Global Export', path: '/infrastructure', icon: Truck },
    ]
  },
  { 
    label: 'About Us', 
    path: '/about',
    children: [
      { label: 'Our Vision', desc: 'Turning waste into value', path: '/about', icon: Eye },
      { label: 'Leadership', desc: 'Meet our founders', path: '/about', icon: Users },
      { label: 'Our Mission', desc: 'Eco-friendly solutions', path: '/about', icon: Target },
      { label: 'Production Capacity', desc: 'Scale & capabilities', path: '/about', icon: Factory },
      { label: 'We Are Known For', desc: 'Quality & reliability', path: '/about', icon: BadgeCheck },
    ]
  },
  { label: 'Contact', path: '/contact' },
];

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setHoveredNav(null);
    setMobileExpanded(null);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface selection:bg-accent selection:text-white">
      {/* Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || hoveredNav 
            ? 'py-2 bg-white/95 backdrop-blur-lg border-b border-stone-200 shadow-sm' 
            : 'py-4 md:py-6 bg-transparent backdrop-blur-sm border-b border-white/30'
        }`}
        onMouseLeave={() => setHoveredNav(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group relative z-50">
              <img 
                src="/assets/images/KC LOGO.png" 
                alt="Kakatiya Coir Industries - Premium Coir Fiber Logo" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain shadow-sm border border-white/10"
              />
              <div className="flex flex-col">
                <span className={`font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-none ${
                  scrolled || hoveredNav 
                    ? 'text-primary' 
                    : 'text-white drop-shadow-md'
                }`}>KAKATIYA</span>
                <span className={`font-heading font-medium text-[9px] sm:text-[10px] tracking-[0.2em] uppercase leading-none mt-1 ${
                  scrolled || hoveredNav 
                    ? 'text-stone-500' 
                    : 'text-white/90 drop-shadow-md'
                }`}>Coir Industries</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 h-full">
              {navItems.map((item) => (
                <div key={item.path} className="relative group h-full">
                  <Link
                    to={item.path}
                    onMouseEnter={() => item.children && setHoveredNav(item.label)}
                    className={`px-4 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1 ${
                      isActive(item.path) || hoveredNav === item.label
                        ? scrolled || hoveredNav
                          ? 'text-primary bg-primary/10 shadow-sm'
                          : 'text-white bg-white/20 shadow-sm'
                        : scrolled || hoveredNav
                        ? 'text-stone-700 hover:text-primary hover:bg-stone-100/80'
                        : 'text-white hover:text-white hover:bg-white/20 drop-shadow-md'
                    }`}
                  >
                    {item.label}
                    {item.children && <ChevronDown className={`w-3 h-3 transition-transform ${hoveredNav === item.label ? 'rotate-180' : ''}`} />}
                  </Link>
                </div>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block relative z-50">
              <Link
                to="/contact"
                className="group relative flex items-center gap-2 bg-gradient-to-r from-primary to-primary/90 hover:from-accent hover:to-accent/90 text-white px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-accent/30 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  Get Quote 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                if (isMobileMenuOpen) {
                  setMobileExpanded(null);
                }
              }}
              className="md:hidden p-2 text-stone-700 hover:text-primary transition-colors relative z-[70]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mega Menus */}
        <AnimatePresence>
          {navItems.map((item) => (
            item.children && hoveredNav === item.label && (
              <MegaMenu 
                key={item.label}
                items={item.children} 
                title={item.label} 
                isOpen={true} 
                onClose={() => setHoveredNav(null)}
                scrolled={scrolled}
              />
            )
          ))}
        </AnimatePresence>
      </header>

      {/* Mobile Menu - Moved outside header to fix stacking context */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-[60] overflow-hidden"
          >
            {/* Main Menu */}
            <AnimatePresence mode="wait">
              {!mobileExpanded ? (
                <motion.div
                  key="main-menu"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="bg-white/95 backdrop-blur-xl h-full w-full pt-24 overflow-y-auto shadow-xl absolute inset-0"
                >
                  {/* Mobile Menu Header with Logo and Close Button */}
                  <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-stone-100 bg-white/95 backdrop-blur-xl fixed top-0 left-0 right-0 z-10">
                    <Link 
                      to="/" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 group"
                    >
                      <img 
                        src="/assets/images/KC LOGO.png" 
                        alt="Kakatiya Coir Industries - Premium Coir Fiber Logo" 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain shadow-sm border border-stone-200"
                      />
                      <div className="flex flex-col">
                        <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-none text-primary">KAKATIYA</span>
                        <span className="font-heading font-medium text-[9px] sm:text-[10px] tracking-[0.2em] uppercase leading-none mt-1 text-stone-500">Coir Industries</span>
                      </div>
                    </Link>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setMobileExpanded(null);
                      }}
                      className="p-2 text-stone-700 hover:text-primary transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 pb-20">
                    {navItems.map((item) => (
                      <div key={item.path}>
                        {/* Main Menu Item Link */}
                        <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-4">
                          <Link
                            to={item.path}
                            onClick={() => !item.children && setIsMobileMenuOpen(false)}
                            className={`text-lg font-bold ${
                              isActive(item.path) ? 'text-primary' : 'text-stone-900'
                            }`}
                          >
                            {item.label}
                          </Link>
                          {item.children && (
                            <button 
                              onClick={(e) => {
                                e.preventDefault();
                                setMobileExpanded(item.label);
                              }}
                              className="p-2 -mr-2"
                            >
                              <ChevronDown className="w-5 h-5 text-stone-600 rotate-[-90deg]" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {/* CTA Button */}
                    <div className="pt-6 border-t border-stone-100">
                      <Link
                        to="/contact"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/90 hover:from-accent hover:to-accent/90 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-accent/30 active:scale-95 overflow-hidden"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative z-10 flex items-center gap-2">
                          Get Quote 
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="submenu"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="bg-white/95 backdrop-blur-xl h-full w-full pt-24 overflow-y-auto shadow-xl absolute inset-0"
                >
                  {/* Mobile Menu Header with Logo and Close Button */}
                  <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-stone-100 bg-white/95 backdrop-blur-xl fixed top-0 left-0 right-0 z-10">
                    <Link 
                      to="/" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 group"
                    >
                      <img 
                        src="/assets/images/KC LOGO.png" 
                        alt="Kakatiya Coir Industries - Premium Coir Fiber Logo" 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain shadow-sm border border-stone-200"
                      />
                      <div className="flex flex-col">
                        <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-none text-primary">KAKATIYA</span>
                        <span className="font-heading font-medium text-[9px] sm:text-[10px] tracking-[0.2em] uppercase leading-none mt-1 text-stone-500">Coir Industries</span>
                      </div>
                    </Link>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setMobileExpanded(null);
                      }}
                      className="p-2 text-stone-700 hover:text-primary transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-20">
                    {/* Back Button */}
                    <button
                      onClick={() => setMobileExpanded(null)}
                      className="flex items-center gap-2 text-stone-600 hover:text-primary mb-6 font-medium transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      <span>Back</span>
                    </button>

                    {/* Submenu Content */}
                    {navItems
                      .filter(item => item.children && item.label === mobileExpanded)
                      .map((item) => (
                        <div key={item.label}>
                          {/* Intro Section */}
                          <div className="mb-6 pb-6 border-b border-stone-100">
                            <h3 className="font-heading font-extrabold text-2xl text-primary mb-3">{item.label}</h3>
                            <p className="text-stone-500 text-sm leading-relaxed mb-4">
                              Explore our comprehensive range of {item.label.toLowerCase()} solutions designed for global industrial standards.
                            </p>
                            <Link 
                              to={item.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="text-accent font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                            >
                              View All <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>

                          {/* Menu Items Grid */}
                          <div className="grid grid-cols-1 gap-4">
                            {item.children?.map((child) => (
                              <Link
                                key={child.label}
                                to={child.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="group block p-4 rounded-xl hover:bg-stone-50 transition-colors active:bg-stone-100"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-bold text-stone-900 group-hover:text-primary transition-colors">{child.label}</span>
                                  {child.icon && (
                                    <child.icon className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                                  )}
                                </div>
                                {child.desc && (
                                  <p className="text-xs text-stone-500 group-hover:text-stone-600 transition-colors">
                                    {child.desc}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-white border-t border-stone-800 relative overflow-hidden">
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-10 bg-grain pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8">
            
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center space-x-3">
                <img 
                  src="/assets/images/KC LOGO.png" 
                  alt="Kakatiya Coir Industries - Premium Coir Fiber Logo" 
                  className="w-12 h-12 rounded-lg object-contain border border-white/20"
                />
                <div className="flex flex-col">
                  <span className="font-heading font-bold text-lg text-white leading-none">KAKATIYA</span>
                  <span className="font-heading text-[10px] tracking-[0.2em] uppercase text-stone-400 leading-none mt-1">Coir Industries</span>
                </div>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
                Turning natural coconut waste into sustainable global solutions. We are ISO 9001:2015 certified manufacturers of premium Coir Fibre and Cocopeat.
              </p>
              <div className="flex flex-col space-y-3 pt-2">
                 <div className="bg-white/5 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-accent border border-white/10 flex items-center gap-2 w-fit">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    ISO 9001:2015
                 </div>
                 <p className="text-xs text-stone-500">GSTIN: 37AAWFK9427H1ZK</p>
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-6">Explore</h3>
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-stone-300 hover:text-accent transition-colors text-sm font-medium">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-6">Products</h3>
              <ul className="space-y-4">
                <li><Link to="/products" className="text-stone-300 hover:text-accent transition-colors text-sm font-medium">Coir Fibre (Grade A)</Link></li>
                <li><Link to="/products" className="text-stone-300 hover:text-accent transition-colors text-sm font-medium">Cocopeat Blocks</Link></li>
                <li><Link to="/products" className="text-stone-300 hover:text-accent transition-colors text-sm font-medium">Grow Bags</Link></li>
                <li><Link to="/products" className="text-stone-300 hover:text-accent transition-colors text-sm font-medium">Coir Discs</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-6">Contact</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 group cursor-pointer">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0 group-hover:text-white transition-colors" />
                  <span className="text-stone-300 text-sm group-hover:text-white transition-colors">
                    R5 No. 31/1, Main Road,<br/>
                    Vijayrai Village, Pedavegi Mandal,<br/>
                    Eluru District, Andhra Pradesh – 534475
                  </span>
                </li>
                 <li className="flex items-center space-x-3 group cursor-pointer">
                  <Phone className="w-5 h-5 text-accent shrink-0 group-hover:text-white transition-colors" />
                  <span className="text-stone-300 text-sm group-hover:text-white transition-colors">+91 95428 59859</span>
                </li>
                <li className="flex items-center space-x-3 group cursor-pointer">
                  <Mail className="w-5 h-5 text-accent shrink-0 group-hover:text-white transition-colors" />
                  <span className="text-stone-300 text-sm group-hover:text-white transition-colors">kakatiyacoirho@gmail.com</span>
                </li>
              </ul>
              
              <div className="mt-8 flex items-center gap-4">
                 <a 
                   href="https://www.linkedin.com/company/kakatiya-coir-industries" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors text-white"
                   aria-label="Visit our LinkedIn page"
                 >
                    <Linkedin className="w-5 h-5" />
                 </a>
                 <a 
                   href="https://www.instagram.com/kakatiyacoirindustries" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors text-white"
                   aria-label="Visit our Instagram page"
                 >
                    <Instagram className="w-5 h-5" />
                 </a>
              </div>
            </div>

          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-stone-500 text-xs">
            <p>&copy; {new Date().getFullYear()} Kakatiya Coir Industries. Made in India.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
               <span className="hover:text-white cursor-pointer">Privacy Policy</span>
               <span className="hover:text-white cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
