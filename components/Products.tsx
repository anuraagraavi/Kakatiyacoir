import React, { useState } from 'react';
import { Layers, Package, Droplets, Sprout, Wind, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import AIImage from './AIImage';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'fiber' | 'cocopeat'>('fiber');

  return (
    <div className="w-full bg-surface min-h-screen">
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0 opacity-50">
          <AIImage 
            prompt="High quality bundle of golden coir fibre, clean texture, isolated, studio lighting, close up"
            alt="Coir Products Hero"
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
              Our Range
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-tight mb-4 sm:mb-6 drop-shadow-2xl">
              World-Class <span className="text-accent">Product Line</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
               Premium Grade Coir Fibre and Cocopeat Blocks tailored for global industries. Meticulously processed for purity and consistency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="sticky top-16 sm:top-20 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex w-full">
            <button
              onClick={() => setActiveTab('fiber')}
              className={`flex-1 w-1/2 py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-10 font-bold text-[10px] sm:text-xs md:text-sm tracking-tight sm:tracking-wider md:tracking-widest uppercase transition-all relative text-center ${
                activeTab === 'fiber' ? 'text-primary' : 'text-stone-400 hover:text-primary'
              }`}
            >
              Coir Fibre (A-Grade)
              {activeTab === 'fiber' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />}
            </button>
            <button
              onClick={() => setActiveTab('cocopeat')}
              className={`flex-1 w-1/2 py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-10 font-bold text-[10px] sm:text-xs md:text-sm tracking-tight sm:tracking-wider md:tracking-widest uppercase transition-all relative text-center ${
                activeTab === 'cocopeat' ? 'text-primary' : 'text-stone-400 hover:text-primary'
              }`}
            >
              Cocopeat & Grow Bags
              {activeTab === 'cocopeat' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20 min-h-[60vh]">
          {activeTab === 'fiber' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16"
            >
              {/* Left: Product Showcase */}
              <div className="lg:col-span-5 space-y-6 sm:space-y-8 md:sticky md:top-40 h-fit">
                <div className="relative rounded-xl sm:rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl group">
                   <AIImage 
                    prompt="High quality bundle of golden coir fibre, clean texture, isolated, studio lighting, close up"
                    alt="Coir Fibre"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                    aspectRatio="3:4"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                   <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 text-white">
                     <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">Premium Grade A</h3>
                     <p className="opacity-80 text-sm sm:text-base">Golden Brown Fibre</p>
                   </div>
                </div>
                
                <div className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-stone-200 shadow-sm">
                   <h4 className="font-bold text-primary mb-4 flex items-center gap-2 uppercase tracking-widest text-xs">
                     <Layers className="w-4 h-4 text-accent" /> Applications
                   </h4>
                   <ul className="grid grid-cols-2 gap-4">
                     {['Mattress Manufacturing', 'Geo-textiles', 'Erosion Control', 'Ropes & Mats', 'Composite Material'].map((item) => (
                       <li key={item} className="flex items-center text-stone-600 text-sm font-medium">
                         <div className="w-2 h-2 rounded-full bg-accent mr-3" /> {item}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

              {/* Right: Technical Specs */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8 md:space-y-12">
                 <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-4 sm:mb-6">Coir Fibre <span className="text-accent">Grade A</span></h2>
                    <p className="text-stone-600 text-lg leading-relaxed">
                      Our flagship product. We manufacture fine-grade, A-Grade brown coir fibre—carefully processed through advanced screeners to remove pith and dust. The result is a clean, uniform fibre ideal for industrial applications.
                    </p>
                 </div>
                 
                 {/* Comprehensive Data Table */}
                 <div className="overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl border-0 sm:border border-stone-200 shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-stone-50 border-b border-stone-200">
                          <th className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-tight sm:tracking-wider md:tracking-widest text-stone-500">Parameter</th>
                          <th className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-tight sm:tracking-wider md:tracking-widest text-primary">Technical Specification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 bg-white">
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Fibre Length</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-stone-600 break-words">5 – 20 cm</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Moisture</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-stone-600 break-words">15 – 18%</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Impurities (Shell/Sand)</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-accent font-bold break-words">≤ 3%</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Dust Content</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-accent font-bold break-words">≤ 3%</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Bale Weight</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-stone-600 break-words">120 Kg (±5%)</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Packing</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-stone-600 break-words">Compressed with PET Straps</td>
                        </tr>
                        <tr>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Loading (40FT HQ)</td>
                           <td className="py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 text-[10px] sm:text-xs md:text-sm text-stone-600 break-words">170 – 180 Bales (20 – 21 MT)</td>
                        </tr>
                      </tbody>
                    </table>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
                       <h4 className="font-bold text-primary mb-2">Clean Bundles</h4>
                       <p className="text-sm text-stone-600">We ensure minimal dust and uniform texture in every bale, suitable for high-end upholstery.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
                       <h4 className="font-bold text-primary mb-2">Export Ready</h4>
                       <p className="text-sm text-stone-600">PET-strapped for secure handling. Fast loading capabilities ensure quick turnaround.</p>
                    </div>
                 </div>

                 {/* Why Our Coir Fibre Section */}
                 <div className="bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-white relative overflow-hidden mt-8 sm:mt-12">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="relative z-10">
                       <h3 className="text-3xl font-heading font-bold mb-8 text-center">Why Our Coir Fibre?</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">Only A-Grade Fibre</h4>
                                <p className="text-stone-300 text-sm">Premium quality guaranteed in every bale</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">PET-Strapped 120 Kg Bales</h4>
                                <p className="text-stone-300 text-sm">Secure, standardized packaging</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">Fine texture, low dust</h4>
                                <p className="text-stone-300 text-sm">≤3% dust content, ideal for upholstery</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">Clean, uniform bundles</h4>
                                <p className="text-stone-300 text-sm">Consistent quality across all batches</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">Export-ready packing</h4>
                                <p className="text-stone-300 text-sm">Meets international shipping standards</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                                <span className="text-white text-xs font-bold">✓</span>
                             </div>
                             <div>
                                <h4 className="font-bold mb-1">Fast loading & delivery</h4>
                                <p className="text-stone-300 text-sm">24-48 hour dispatch capability</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-12 sm:space-y-16 md:space-y-20"
            >
              {/* Cocopeat Intro */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-center">
                 <div className="order-2 lg:order-1">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-4 sm:mb-6">Cocopeat <span className="text-accent">Blocks</span></h2>
                    <p className="text-stone-600 text-lg leading-relaxed mb-8">
                      A premium growing medium renowned for high water retention and excellent aeration. We offer both Low EC (Washed) and High EC (Unwashed) 5Kg blocks to suit professional horticulture and greenhouse farming.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                       <div className="px-4 sm:px-6 py-2 sm:py-3 bg-white border border-stone-200 rounded-xl flex items-center gap-2 sm:gap-3">
                          <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                          <span className="font-bold text-stone-700 text-sm sm:text-base">High Retention</span>
                       </div>
                       <div className="px-4 sm:px-6 py-2 sm:py-3 bg-white border border-stone-200 rounded-xl flex items-center gap-2 sm:gap-3">
                          <Sprout className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                          <span className="font-bold text-stone-700 text-sm sm:text-base">Great Aeration</span>
                       </div>
                    </div>
                 </div>
                 <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl order-1 lg:order-2">
                    <AIImage 
                        prompt="Compressed block of coconut peat soil, brown texture, organic gardening medium, on wooden surface, garden background, high quality"
                        alt="Cocopeat"
                        className="absolute inset-0 w-full h-full object-cover"
                        aspectRatio="4:3"
                    />
                 </div>
              </div>

              {/* Comparison Data Table */}
              <div className="overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl border-0 sm:border border-stone-200 shadow-xl bg-white">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="bg-stone-50 border-b border-stone-200">
                          <th className="py-2 px-2 sm:py-3 sm:px-4 md:py-5 md:px-6 lg:px-10 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-tight sm:tracking-wider md:tracking-widest text-stone-500">Parameter</th>
                          <th className="py-2 px-2 sm:py-3 sm:px-4 md:py-5 md:px-6 lg:px-10 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-tight sm:tracking-wider md:tracking-widest text-primary border-l-0 sm:border-l border-stone-200">Low EC Block (Washed)</th>
                          <th className="py-2 px-2 sm:py-3 sm:px-4 md:py-5 md:px-6 lg:px-10 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-tight sm:tracking-wider md:tracking-widest text-stone-700 border-l-0 sm:border-l border-stone-200">High EC Block (Unwashed)</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Weight</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5 Kg (±200g)</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5 Kg (±200g)</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">EC Level</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-accent font-bold border-l-0 sm:border-l border-stone-100 break-words">≤ 0.5 mS/cm</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">≤ 2.0 mS/cm</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">pH</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5.2 – 6.8</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5.2 – 6.8</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Moisture</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">10 – 15%</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">10 – 15%</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Expansion Volume</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">70 – 80 Litres</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">70 – 80 Litres</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Impurities</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">Max 10%</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">Max 10%</td>
                       </tr>
                       <tr className="hover:bg-stone-50 transition-colors">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Compression Ratio</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5:1</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words">5:1</td>
                       </tr>
                       <tr className="bg-stone-50/50">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Packing</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words" colSpan={2}>
                             220 blocks per pallet
                          </td>
                       </tr>
                       <tr className="bg-stone-50/50">
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 font-bold text-[10px] sm:text-xs md:text-sm text-stone-700 break-words">Loading (40FT)</td>
                          <td className="py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:px-10 text-[10px] sm:text-xs md:text-sm text-stone-600 border-l-0 sm:border-l border-stone-100 break-words" colSpan={2}>
                             22 tons (palletized) / 26 tons (loose)
                          </td>
                       </tr>
                    </tbody>
                 </table>
              </div>

              {/* Extended Product Range */}
              <div>
                 <h3 className="text-2xl font-bold text-stone-900 mb-8 text-center">Extended Product Range</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                    
                    {/* Grow Bags */}
                    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-stone-200 hover:shadow-lg transition-all group relative overflow-hidden">
                       <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mb-6 text-stone-600 group-hover:bg-accent group-hover:text-white transition-colors">
                          <Package className="w-7 h-7" />
                       </div>
                       <h4 className="font-bold text-xl mb-4 text-primary">Grow Bags</h4>
                       <p className="text-stone-500 text-sm mb-4">
                          Used widely in greenhouse and polyhouse farming. Clean, compressed, easy to hydrate.
                       </p>
                       <div className="bg-stone-50 p-4 rounded-xl text-xs space-y-2">
                          <p className="font-bold text-stone-700">Available Sizes:</p>
                          <ul className="text-stone-500 list-disc list-inside space-y-1">
                             <li>100 × 15 × 12 cm</li>
                             <li>100 × 15 × 10 cm</li>
                             <li>100 × 15 × 8 cm</li>
                          </ul>
                       </div>
                    </div>

                    {/* Coir Discs */}
                    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-stone-200 hover:shadow-lg transition-all group">
                       <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mb-6 text-stone-600 group-hover:bg-accent group-hover:text-white transition-colors">
                           <div className="w-7 h-7 rounded-full border-4 border-current" />
                       </div>
                       <h4 className="font-bold text-xl mb-4 text-primary">Coir Discs</h4>
                       <p className="text-stone-500 text-sm mb-4">
                          Ideal for seed starters, potted plants & retail packaging.
                       </p>
                       <div className="bg-stone-50 p-4 rounded-xl text-xs space-y-2">
                          <div className="flex justify-between">
                             <span className="font-bold text-stone-700">Expansion:</span>
                             <span className="text-stone-600">4x – 6x</span>
                          </div>
                          <div className="flex justify-between">
                             <span className="font-bold text-stone-700">pH / EC:</span>
                             <span className="text-stone-600">6.0-7.0 / &lt;1</span>
                          </div>
                          <p className="font-bold text-stone-700 pt-2 border-t border-stone-200 mt-2">Sizes:</p>
                          <p className="text-stone-500">35mm, 40mm, 50mm, 100mm</p>
                       </div>
                    </div>

                    {/* Loose Bags */}
                    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-stone-200 hover:shadow-lg transition-all group">
                       <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mb-6 text-stone-600 group-hover:bg-accent group-hover:text-white transition-colors">
                          <Wind className="w-7 h-7" />
                       </div>
                       <h4 className="font-bold text-xl mb-4 text-primary">Loose Bags</h4>
                       <p className="text-stone-500 text-sm mb-4">
                          25 Kg bags available as washed or unwashed. Ideal for bulk nursery distributors.
                       </p>
                       <div className="mt-auto">
                          <button className="text-accent font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                             Request Custom Size <ArrowRight className="w-4 h-4" />
                          </button>
                       </div>
                    </div>

                 </div>
              </div>

              {/* Why Our Cocopeat Section */}
              <div className="bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                 <div className="relative z-10">
                    <h3 className="text-3xl font-heading font-bold mb-8 text-center">Why Our Cocopeat?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                       <div className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                             <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <div>
                             <h4 className="font-bold mb-1">Uniform texture</h4>
                             <p className="text-stone-300 text-sm">Consistent quality in every batch</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                             <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <div>
                             <h4 className="font-bold mb-1">Neutral pH & Low EC</h4>
                             <p className="text-stone-300 text-sm">Optimal for plant growth</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                             <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <div>
                             <h4 className="font-bold mb-1">Eco-friendly and reusable</h4>
                             <p className="text-stone-300 text-sm">100% biodegradable material</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                             <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <div>
                             <h4 className="font-bold mb-1">Packs more volume with less weight</h4>
                             <p className="text-stone-300 text-sm">5:1 compression ratio</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                             <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <div>
                             <h4 className="font-bold mb-1">Great for roots</h4>
                             <p className="text-stone-300 text-sm">Moisture + air + nutrients in balance</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
      </div>
    </div>
  );
};

export default Products;