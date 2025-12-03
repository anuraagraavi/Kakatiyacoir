
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import AIImage from './AIImage';

const AboutTeaser: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           
           <div className="relative order-2 lg:order-1">
              <div className="aspect-square rounded-full overflow-hidden border-8 border-stone-50 shadow-2xl max-w-md mx-auto relative z-10">
                 <AIImage 
                    prompt="Indian business founders looking at coconut farm, professional portrait, natural lighting, confident"
                    alt="Founders"
                    className="w-full h-full object-cover"
                    aspectRatio="1:1"
                 />
              </div>
              {/* Decor */}
              <div className="absolute top-10 left-10 w-full h-full rounded-full border border-stone-200 -z-0 translate-x-4 translate-y-4" />
           </div>

           <div className="order-1 lg:order-2">
              <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">
                 Est. 2021
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-primary mb-6 sm:mb-8 leading-tight">
                 Building a <span className="text-accent">Sustainable</span> Legacy.
              </h2>
              
              <div className="relative pl-6 sm:pl-8 border-l-4 border-accent/30 mb-6 sm:mb-8">
                 <Quote className="absolute -top-4 -left-3 w-5 h-5 sm:w-6 sm:h-6 text-accent bg-white p-1" />
                 <p className="text-base sm:text-lg md:text-xl italic text-stone-600 font-medium">
                    "Our mission is simple: To build an eco-friendly business using natural coconut waste, minimizing environmental impact while maximizing industrial utility."
                 </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                 <Link to="/about" className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all">
                    Read Our Story
                 </Link>
                 <Link to="/contact" className="inline-flex items-center justify-center gap-2 text-primary font-bold px-8 py-4 hover:bg-stone-50 rounded-full transition-all">
                    Meet the Team <ArrowRight className="w-4 h-4" />
                 </Link>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
};

export default AboutTeaser;
