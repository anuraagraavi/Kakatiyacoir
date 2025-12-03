
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Settings, Truck, Leaf, Globe, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import AIImage from './AIImage';
import ProductSpotlight from './ProductSpotlight';
import InfrastructureTeaser from './InfrastructureTeaser';
import AboutTeaser from './AboutTeaser';

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-900 pb-24 sm:pb-32">
        {/* Background Texture/Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1612510360261-498a6c0b8e4f?q=80&w=2533&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Coir fibre texture background"
            className="w-full h-full object-cover scale-105"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-stone-900 via-stone-900/70 to-stone-900/30" />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24 md:pt-32 lg:pt-40">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <span className="px-4 py-1.5 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-accent/20">
                  Since 2021
                </span>
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md text-stone-200 text-xs font-bold uppercase tracking-widest rounded-full border border-white/10">
                  ISO 9001:2015 Certified
                </span>
              </div>
              
              <p className="text-base sm:text-lg md:text-xl text-accent font-bold mb-4 sm:mb-5 tracking-wide drop-shadow-md">
                Naturally Strong. Globally Trusted.
              </p>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-[1.1] mb-4 sm:mb-5 tracking-tight drop-shadow-2xl">
                Engineered by <span className="text-accent">Nature.</span> <br/>
                Perfected by <span className="text-white/50">Tech.</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-stone-300 mb-3 max-w-xl leading-relaxed font-medium drop-shadow-md">
                Premium Coir & Cocopeat Solutions, Made in India
              </p>
              
              <p className="text-base sm:text-lg md:text-xl text-stone-300 mb-8 sm:mb-12 max-w-xl leading-relaxed font-light drop-shadow-md">
                We transform 7 acres of natural coconut resources into premium A-Grade Coir Fibre and Cocopeat using state-of-the-art automation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
                <Link 
                  to="/products"
                  className="bg-accent hover:bg-accent/90 text-white px-6 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-4 rounded-full font-bold text-sm sm:text-base md:text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2 sm:gap-3 group"
                >
                  Explore Products <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/infrastructure"
                  className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-4 rounded-full font-bold text-sm sm:text-base md:text-lg transition-all flex items-center justify-center hover:border-white/40"
                >
                  Virtual Tour
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats Strip - Visible on Mobile now */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-lg border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 border-b lg:border-b-0 border-white/10">
              {[
                { label: "Production Area", value: "7 Acres" },
                { label: "Monthly Output", value: "150 Tonnes" },
                { label: "Dispatch Time", value: "24-48 Hrs" },
                { label: "Quality Grade", value: "A-Grade Only" },
              ].map((stat, i) => (
                <div key={i} className={`py-6 md:py-8 px-4 md:px-6 ${i > 1 ? 'border-t lg:border-t-0 border-white/10' : ''}`}>
                  <p className="text-stone-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-white text-xl md:text-3xl font-heading font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bento Grid Features - "Why Us" */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-accent font-bold text-sm tracking-widest uppercase mb-4">Why Kakatiya Coir?</h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">Industrial Precision meets Organic Purity.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 sm:gap-6 min-h-[400px] md:h-[800px]">
            
            {/* Feature 1: Automation (Large) */}
            <motion.div 
              whileHover={{ scale: 0.99 }}
              className="md:col-span-2 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg min-h-[400px]"
            >
              <div className="absolute inset-0 w-full h-full">
                 <AIImage
                    prompt="Modern industrial factory floor with green automated machinery processing coconut husks, clean environment, high tech, wide angle"
                    alt="Automation"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    aspectRatio="4:3"
                 />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-10">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-accent rounded-2xl flex items-center justify-center mb-6 text-white shadow-xl">
                  <Settings className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-3">Fully Automated Facility</h4>
                <p className="text-stone-300 text-base md:text-lg max-w-md">
                  One of the first in Andhra Pradesh to minimize labour dependency, ensuring zero-contamination and consistent output at scale.
                </p>
              </div>
            </motion.div>

            {/* Feature 2: Logistics (Medium) */}
            <motion.div 
               whileHover={{ scale: 0.99 }}
               className="bg-white p-8 rounded-[2rem] border border-stone-200 shadow-sm flex flex-col justify-between group min-h-[250px]"
            >
               <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-2">Rapid Dispatch</h4>
                  <p className="text-stone-600 text-sm">
                    Strategic location ensures 24-48hr turnaround. Capable of loading 26 MT per container.
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-xs font-bold text-stone-500 uppercase tracking-wider">
                     <BadgeCheck className="w-4 h-4 text-accent" /> Partner: VRL Logistics
                  </div>
               </div>
               <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm cursor-pointer">
                 <span>Logistics Network</span> <ArrowRight className="w-4 h-4" />
               </div>
            </motion.div>

            {/* Feature 3: Purity (Medium) */}
            <motion.div 
               whileHover={{ scale: 0.99 }}
               className="bg-primary p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-[2rem] shadow-sm flex flex-col justify-between text-white relative overflow-hidden min-h-[200px] sm:min-h-[250px]"
            >
               {/* Decorative Circle */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
               
               <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 text-accent backdrop-blur-sm border border-white/10">
                    <Leaf className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold mb-2">Purity Guaranteed</h4>
                  <p className="text-stone-300 text-xs sm:text-sm">
                    Advanced screening technology ensures ≤3% impurities. A-Grade fibre only.
                  </p>
               </div>
               <div className="mt-4 sm:mt-6">
                 <div className="w-full bg-white/10 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div className="bg-accent h-full w-[97%]" />
                 </div>
                 <span className="text-[10px] sm:text-xs text-stone-400 font-mono">97% PURITY METRIC</span>
               </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* NEW: Product Spotlight */}
      <ProductSpotlight />

      {/* NEW: Infrastructure Teaser */}
      <InfrastructureTeaser />

      {/* Global Reach Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-stone-900 text-white overflow-hidden relative">
        {/* Abstract Map Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 100 50">
             {/* Simple abstraction of dots representing world map */}
             <circle cx="20" cy="15" r="0.5" fill="currentColor" />
             <circle cx="22" cy="18" r="0.5" fill="currentColor" />
             <circle cx="70" cy="15" r="0.5" fill="currentColor" />
             <circle cx="75" cy="12" r="0.5" fill="currentColor" />
             <circle cx="80" cy="20" r="0.5" fill="currentColor" />
             <path d="M20 15 Q 50 -10 75 12" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
           </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
           <div className="flex flex-col lg:flex-row items-center gap-16 mb-16">
              <div className="lg:w-1/2">
                <h2 className="text-accent font-bold text-sm tracking-widest uppercase mb-4">Global Reach</h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 sm:mb-8">From West Godavari<br/>to the World.</h3>
                <p className="text-stone-400 text-lg mb-8 leading-relaxed">
                  We have built a robust export network that serves demanding markets across the globe. Our packing ensures product integrity over long sea voyages.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { country: "China", region: "Key Market" },
                    { country: "Europe", region: "Expansion" },
                    { country: "SE Asia", region: "Partner Network" },
                    { country: "Middle East", region: "Growing Demand" },
                  ].map((market) => (
                    <div key={market.country} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <Globe className="w-6 h-6 text-accent" />
                      <div>
                        <p className="font-bold">{market.country}</p>
                        <p className="text-xs text-stone-500 uppercase tracking-wider">{market.region}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:w-1/2 relative">
                 <div className="relative aspect-square rounded-full border border-white/10 flex items-center justify-center p-12">
                    <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                    <div className="absolute inset-8 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    
                    <div className="text-center relative z-10">
                       <span className="block text-6xl font-bold text-white mb-2">100+</span>
                       <span className="text-accent uppercase tracking-widest text-sm font-bold">Containers / Year</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Export Capabilities Section */}
           <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
              <h3 className="text-3xl font-heading font-bold mb-8 text-center">Export Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Loading Capacity</h4>
                    <p className="text-stone-300 mb-1">Coir Fibre: Up to 21 MT per 40FT HQ</p>
                    <p className="text-stone-300">Cocopeat Blocks: 22 tons (palletized) / 26 tons (loose)</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Dispatch Time</h4>
                    <p className="text-stone-300">24–48 hours from order confirmation</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Shipping Access</h4>
                    <p className="text-stone-300">All major Indian ports to global destinations</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Logistics Partner</h4>
                    <p className="text-stone-300">VRL Logistics - Trusted name in freight</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Container Handling</h4>
                    <p className="text-stone-300">Skilled manual and semi-automated loading</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-wider">Load Options</h4>
                    <p className="text-stone-300">Palletized & loose load options available</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* NEW: About Teaser */}
      <AboutTeaser />

      {/* Call to Action */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-24 bg-surface overflow-hidden">
         {/* Background Pattern */}
         <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
         </div>
         
         <div className="max-w-full sm:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="bg-gradient-to-br from-primary via-primary to-primary/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative border border-primary/20"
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
               
               <div className="relative z-10 p-6 sm:p-8 md:p-12 lg:p-20 text-center">
                  <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.2 }}
                  >
                     <span className="inline-block px-4 py-1.5 bg-accent/20 backdrop-blur-sm text-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-accent/30">
                        Start Your Order
                     </span>
                     <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white mb-4 sm:mb-6 leading-tight">
                        Ready to scale your <span className="text-accent">supply?</span>
                     </h2>
                     <p className="text-stone-200 text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                        Get premium A-Grade Coir Fibre and Cocopeat delivered reliably to your port. Fast turnaround, consistent quality, global reach.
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
                        Request Bulk Quote
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                     </Link>
                     <Link 
                        to="/products" 
                        className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md border-2 border-white/30 hover:border-white/50 hover:bg-white/20 text-white font-bold py-2.5 px-6 sm:py-4 sm:px-8 md:py-5 md:px-10 rounded-xl sm:rounded-full transition-all text-sm sm:text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-105"
                     >
                        View Specifications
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
                        <span>24-48hr Dispatch</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <BadgeCheck className="w-4 h-4 text-accent" />
                        <span>ISO 9001:2015 Certified</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <BadgeCheck className="w-4 h-4 text-accent" />
                        <span>Global Export Network</span>
                     </div>
                  </motion.div>
               </div>
            </motion.div>
         </div>
      </section>

    </div>
  );
};

export default Home;
