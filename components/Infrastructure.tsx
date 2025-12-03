import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, BadgeCheck } from 'lucide-react';
import AIImage from './AIImage';

const steps = [
  {
    id: 1,
    title: "Commencement of Plant Operations",
    desc: "Our state-of-the-art facility begins operations with raw coconut husk intake. The plant is strategically located across 7 acres of coconut farmland in West Godavari District, designed for efficient processing from day one.",
    imagePrompt: "Outdoor industrial area with palm trees, yellow front-end loader, conveyor belt system, piles of brown coir material, clear blue sky, factory startup",
    metric: "7 Acres Facility"
  },
  {
    id: 2,
    title: "Yard-Level Bulk Loading",
    desc: "Our 7-acre facility in West Godavari handles massive husk intake. The yard is designed for continuous feeding, ensuring our machines never stop.",
    imagePrompt: "Large outdoor industrial yard with piles of coconut husks, yellow bulldozer loader moving material, sunny day, blue sky, factory background",
    metric: "7 Acres Area"
  },
  {
    id: 3,
    title: "Fibre Screener in Action",
    desc: "Raw material passes through automated screeners. This critical step separates the pith from the fibre, guaranteeing our signature A-Grade purity with low dust content.",
    imagePrompt: "Large cylindrical rotating mesh drum fibre screener, yellow metal frame, brown coir fibres being fed via conveyor belt, processed fibres accumulating, palm trees background",
    metric: "≤3% Dust"
  },
  {
    id: 4,
    title: "Automated Line in Motion",
    desc: "Clean fibre enters the compression line. Our fully automated hydraulic presses compress fibre into 120kg bales, strapped and ready for export.",
    imagePrompt: "Indoor industrial facility with automated conveyor belt system, brown coir fibres being transported along multiple elevated belts, processed coir piles on concrete floor, metal structure",
    metric: "120kg Bales"
  },
  {
    id: 5,
    title: "Container Ready for Dispatch",
    desc: "Finished goods are moved to the loading bay. We can load 21 MT of Fibre or 26 MT of Cocopeat per 40FT container within 24-48 hours.",
    imagePrompt: "Shipping container with doors open being loaded with brown coir bales, truck, logistics, warehouse background, industrial",
    metric: "24Hr Turnaround"
  },
  {
    id: 6,
    title: "Final Packaging & Logistics",
    desc: "Our partnership with VRL Logistics ensures reliable delivery. Finished products are carefully packaged and loaded onto transport vehicles, ready for domestic and international dispatch.",
    imagePrompt: "Large orange and yellow semi-trailer truck branded VRL LOGISTICS, parked inside warehouse loading bay, loaded with packaged coir blocks, metal structure, concrete floor",
    metric: "VRL Logistics"
  }
];

export default function InfrastructureScroll() {
  return (
    <div className="bg-surface w-full overflow-x-hidden">
        
        {/* Hero Section */}
        <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
          <div className="absolute inset-0 z-0 opacity-50">
            <AIImage 
              prompt="Modern industrial factory floor with green automated machinery processing coconut husks, clean environment, high tech, wide angle"
              alt="Factory Interior"
              className="w-full h-full object-cover"
              aspectRatio="16:9"
            />
          </div>
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-black/40" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="px-4 py-1.5 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-accent/20 mb-6 inline-block">
                ISO 9001:2015 Certified
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-tight mb-4 sm:mb-6 drop-shadow-2xl">
                Inside Our <span className="text-accent">Facility</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
                Take a virtual tour of our manufacturing line. From raw husk intake to export-ready container dispatch.
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* Sticky Stack Pipeline */}
        <div className="relative pb-12 sm:pb-16 md:pb-32 px-4 md:px-0 pt-12 sm:pt-16 md:pt-20">
          {steps.map((step, index) => (
            <div key={step.id} className="md:sticky md:top-24 lg:md:top-20 h-auto min-h-[500px] md:h-[85vh] lg:h-screen flex items-center justify-center mb-8 md:mb-0">
               {/* Card Container */}
               <motion.div 
                 initial={{ y: 50, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 transition={{ duration: 0.5, ease: "easeOut" }}
                 viewport={{ once: true, margin: "-10%" }}
                 className="relative w-full max-w-6xl h-auto min-h-[500px] md:h-[70vh] lg:h-[80vh] bg-stone-900 rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/5"
               >
                 {/* Image Side */}
                 <div className="w-full md:w-3/5 h-2/5 md:h-full relative group overflow-hidden">
                    <AIImage 
                        prompt={step.imagePrompt}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        aspectRatio="4:3"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent md:hidden" />
                 </div>

                 {/* Content Side */}
                 <div className="w-full md:w-2/5 h-3/5 md:h-full bg-stone-900 p-8 md:p-16 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/10 relative overflow-hidden">
                    
                    {/* Step Number Background */}
                    <div className="absolute -top-6 -right-6 md:top-4 md:right-8 text-[8rem] md:text-[12rem] font-bold text-white/[0.03] leading-none select-none pointer-events-none">
                      0{step.id}
                    </div>

                    <div className="relative z-10">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold mb-6 md:mb-8 text-sm md:text-base shadow-lg shadow-accent/20">
                        {step.id}
                      </div>
                      
                      <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-4 md:mb-6 leading-tight">
                        {step.title}
                      </h2>
                      
                      <p className="text-stone-400 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                        {step.desc}
                      </p>

                      <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full backdrop-blur-sm">
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                        <span className="text-white font-bold text-sm md:text-base">{step.metric}</span>
                      </div>
                    </div>
                 </div>
               </motion.div>
            </div>
          ))}
        </div>

        {/* Closing CTA */}
        <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-surface overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary via-primary to-primary/90 rounded-[3rem] overflow-hidden shadow-2xl relative border border-primary/20"
            >
              {/* Animated Background Elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 animate-pulse" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
              
              {/* Decorative Grid Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
              
              <div className="relative z-10 p-12 md:p-20 text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <span className="inline-block px-4 py-1.5 bg-accent/20 backdrop-blur-sm text-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-accent/30">
                    Experience Excellence
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white mb-4 sm:mb-6 leading-tight">
                    Built for <span className="text-accent">Scale.</span> Built for <span className="text-accent">Speed.</span>
                  </h3>
                  <p className="text-stone-200 text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                    Witness our fully automated facility in action. From 7-acre intake to export-ready dispatch, we deliver consistent quality at scale.
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 md:gap-6"
                >
                  <Link 
                    to="/contact" 
                    className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white text-primary hover:bg-accent hover:text-white font-bold py-2.5 px-6 sm:py-4 sm:px-8 md:py-5 md:px-10 rounded-xl sm:rounded-full transition-all text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-accent/30 hover:scale-105 hover:-translate-y-1"
                  >
                    Request a Quote
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                    to="/products" 
                    className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md border-2 border-white/30 hover:border-white/50 hover:bg-white/20 text-white font-bold py-2.5 px-6 sm:py-4 sm:px-8 md:py-5 md:px-10 rounded-xl sm:rounded-full transition-all text-sm sm:text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-105"
                  >
                    View Products
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
                
                {/* Trust Indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-stone-300 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-accent" />
                    <span>7-Acre Facility</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-accent" />
                    <span>Fully Automated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-accent" />
                    <span>24-48hr Dispatch</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
    </div>
  );
}