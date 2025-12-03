import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, Leaf, Target, Users, ArrowRight, BadgeCheck, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import AIImage from './AIImage';

const About: React.FC = () => {
  return (
    <div className="w-full bg-surface overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0 opacity-50">
          <AIImage 
            prompt="Sustainable coconut farm agriculture, green palm trees, organic farming, wide shot, warm sunlight, nature"
            alt="Sustainable Agriculture"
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
              Our Vision
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-tight mb-4 sm:mb-6 drop-shadow-2xl">
              Turning Waste into <span className="text-accent">Value.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              Established in 2021, we are an agro-based innovator building a sustainable ecosystem that transforms coconut husk into world-class industrial material.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founders Section - Magazine Style */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-24 items-center">
              <div className="relative order-2 lg:order-1">
                 <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-stone-200 shadow-2xl">
                    <AIImage 
                        prompt="Two professional Indian men standing in a modern office, business casual attire, smiling, confident leadership, warm lighting"
                        alt="Founders"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        aspectRatio="3:4"
                    />
                 </div>
                 {/* Floating Quote Card */}
                 <div className="relative md:absolute bottom-0 md:bottom-8 -right-0 md:-right-4 lg:-right-12 bg-primary p-6 sm:p-8 rounded-2xl shadow-xl max-w-sm text-white border border-white/10 backdrop-blur-sm mt-6 md:mt-0">
                    <Quote className="w-8 h-8 text-accent mb-4 fill-accent" />
                    <p className="font-heading font-medium italic mb-4">
                      "We aim to leverage technology for sustainability. We are building a future-oriented ecosystem where nature and automation work in harmony."
                    </p>
                    <div className="flex flex-col">
                       <span className="font-bold text-accent">Sridhar Chadalawada</span>
                       <span className="text-xs text-stone-400 uppercase tracking-widest">Founder & Managing Partner</span>
                    </div>
                 </div>
              </div>
              
              <div className="space-y-12 order-1 lg:order-2">
                 <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">Leadership</h2>
                    <div className="space-y-6">
                       <div className="flex items-center gap-4 p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors group">
                          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform">S</div>
                          <div>
                             <h3 className="font-bold text-lg">Sridhar Chadalawada</h3>
                             <p className="text-stone-500 text-sm">Founder & Managing Partner</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4 p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors group">
                          <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform">S</div>
                          <div>
                             <h3 className="font-bold text-lg">Siddhartha Chadalawada</h3>
                             <p className="text-stone-500 text-sm">Executive Partner</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">We Are Known For</h2>
                    <div className="space-y-3 mb-8">
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                          <p className="text-stone-600">Consistent product quality</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                          <p className="text-stone-600">Clean packing & safe delivery</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                          <p className="text-stone-600">Large-scale supply capacity</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                          <p className="text-stone-600">Quick turnaround times</p>
                       </div>
                    </div>
                 </div>

                 <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">Our Mission</h2>
                    <p className="text-stone-600 leading-relaxed text-lg mb-6">
                       To be a reliable global supplier of eco-friendly, soil-less cultivation solutions. We achieve this by combining natural raw material with modern processing and strict quality control.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                          <Leaf className="w-6 h-6 text-accent mb-3" />
                          <h4 className="font-bold text-primary">Eco-Friendly</h4>
                          <p className="text-sm text-stone-500">100% Biodegradable products</p>
                       </div>
                       <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                          <Target className="w-6 h-6 text-accent mb-3" />
                          <h4 className="font-bold text-primary">R&D Focused</h4>
                          <p className="text-sm text-stone-500">Developing new applications</p>
                       </div>
                    </div>
                 </div>

                 <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">Production Capacity</h2>
                    <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 space-y-4">
                       <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                          <span className="font-bold text-stone-700">Coir Fibre</span>
                          <span className="text-accent font-bold">100-150 tonnes/month</span>
                       </div>
                       <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                          <span className="font-bold text-stone-700">Cocopeat Blocks</span>
                          <span className="text-accent font-bold">Up to 26 tonnes/load</span>
                       </div>
                       <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                          <span className="font-bold text-stone-700">Packing Types</span>
                          <span className="text-stone-600">Custom as per buyer needs</span>
                       </div>
                       <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                          <span className="font-bold text-stone-700">Shipping</span>
                          <span className="text-stone-600">From any Indian port to global destinations</span>
                       </div>
                       <div>
                          <span className="font-bold text-stone-700 block mb-2">Current Export Markets:</span>
                          <p className="text-stone-600">China, expanding to Middle East, Europe & Southeast Asia</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
      
      {/* Bottom CTA Banner */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/90 py-12 sm:py-16 md:py-20 lg:py-24 text-center relative overflow-hidden">
         {/* Background Decorations */}
         <div className="absolute inset-0 bg-grain opacity-5" />
         <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
         <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
         
         <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
               <span className="inline-block px-4 py-1.5 bg-accent/20 backdrop-blur-sm text-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-accent/30">
                  Partner With Us
               </span>
               <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white mb-4 sm:mb-6 leading-tight">
                  Join the <span className="text-accent">Green Revolution</span>
               </h2>
               <p className="text-stone-200 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed font-light">
                  Partner with a company that prioritizes the planet as much as profit. Together, we can build a sustainable future.
               </p>
               
               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 md:gap-6"
               >
                  <Link 
                     to="/contact" 
                     className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white text-primary hover:bg-accent hover:text-white font-bold py-2.5 px-6 sm:py-4 sm:px-8 md:py-5 md:px-10 rounded-xl sm:rounded-full transition-all text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-accent/30 hover:scale-105 hover:-translate-y-1"
                  >
                     Get in Touch
                     <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                     to="/products" 
                     className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md border-2 border-white/30 hover:border-white/50 hover:bg-white/20 text-white font-bold py-2.5 px-6 sm:py-4 sm:px-8 md:py-5 md:px-10 rounded-xl sm:rounded-full transition-all text-sm sm:text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-105"
                  >
                     Explore Products
                     <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
               </motion.div>
               
               {/* Trust Badges */}
               <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-8 text-stone-300"
               >
                  <div className="flex items-center gap-2">
                     <Leaf className="w-5 h-5 text-accent" />
                     <span className="font-medium">100% Eco-Friendly</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <BadgeCheck className="w-5 h-5 text-accent" />
                     <span className="font-medium">ISO Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Globe className="w-5 h-5 text-accent" />
                     <span className="font-medium">Global Reach</span>
                  </div>
               </motion.div>
            </motion.div>
         </div>
      </section>
    </div>
  );
};

export default About;