
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Leaf } from 'lucide-react';
import AIImage from './AIImage';

const ProductSpotlight: React.FC = () => {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  return (
    <section className="pt-4 sm:pt-6 md:pt-8 pb-12 sm:pb-16 md:pb-20 lg:pb-24 bg-surface -mt-4 sm:-mt-6 md:-mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 h-auto min-h-[400px] sm:min-h-[450px] md:min-h-[500px] md:h-[500px] lg:h-[600px] xl:h-[700px]">
          
          {/* Coir Fibre Side */}
          <motion.div 
            className="relative rounded-xl sm:rounded-2xl md:rounded-[2rem] overflow-hidden cursor-pointer group h-full"
            initial={false}
            animate={{ 
              width: '100%',
              zIndex: hoveredSide === 'left' ? 20 : 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onMouseEnter={() => setHoveredSide('left')}
            onMouseLeave={() => setHoveredSide(null)}
          >
            <div className="absolute inset-0 bg-stone-900">
               <AIImage 
                 prompt="Close up of golden brown coconut fibre texture, artistic lighting, dark background, premium material" 
                 alt="Coir Fibre"
                 className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700"
                 aspectRatio="3:4"
               />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
            
            <div className="absolute inset-0 flex flex-col">
               <div className="flex-1"></div>
               <div className="p-8 sm:p-10 md:p-12 lg:p-16">
                 <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-accent/20 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6 text-accent border border-accent/20">
                    <Layers className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                 </div>
                 <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-white mb-3 sm:mb-4 md:mb-5">Coir Fibre</h3>
                 <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-md mb-5 sm:mb-6 md:mb-8">
                    Premium A-Grade fibre for mattresses, geo-textiles, and industrial composites. Low dust, high tensile strength.
                 </p>
                 <Link to="/products" className="inline-flex items-center gap-2 sm:gap-3 text-white font-bold text-sm sm:text-base border-b border-accent pb-1 hover:text-accent transition-colors">
                    View Technical Specs <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                 </Link>
               </div>
               <div className="flex-1"></div>
            </div>
          </motion.div>

          {/* Cocopeat Side */}
          <motion.div 
            className="relative rounded-xl sm:rounded-2xl md:rounded-[2rem] overflow-hidden cursor-pointer group h-full"
            initial={false}
            animate={{ 
              width: '100%',
              zIndex: hoveredSide === 'right' ? 20 : 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onMouseEnter={() => setHoveredSide('right')}
            onMouseLeave={() => setHoveredSide(null)}
          >
            <div className="absolute inset-0 bg-[#3d2b1f]">
               <AIImage 
                 prompt="Compressed block of coconut peat soil, rich organic texture, garden background, macro shot" 
                 alt="Cocopeat"
                 className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700"
                 aspectRatio="3:4"
               />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d15] via-[#2a1d15]/40 to-transparent" />
            
            <div className="absolute inset-0 flex flex-col">
               <div className="flex-1"></div>
               <div className="p-8 sm:p-10 md:p-12 lg:p-16">
                 <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6 text-white border border-white/20">
                    <Leaf className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                 </div>
                 <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-white mb-3 sm:mb-4 md:mb-5">Cocopeat</h3>
                 <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-md mb-5 sm:mb-6 md:mb-8">
                    The ultimate growing medium. High water retention, perfect aeration. Available in 5kg blocks and custom grow bags.
                 </p>
                 <Link to="/products" className="inline-flex items-center gap-2 sm:gap-3 text-white font-bold text-sm sm:text-base border-b border-white pb-1 hover:text-stone-300 transition-colors">
                    View EC Levels <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                 </Link>
               </div>
               <div className="flex-1"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProductSpotlight;
