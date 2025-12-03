
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { id: '01', title: 'Sourcing', desc: '7-Acre Facility Intake' },
  { id: '02', title: 'Screening', desc: 'Removal of Pith & Dust' },
  { id: '03', title: 'Baling', desc: 'Automated Compression' },
  { id: '04', title: 'Logistics', desc: 'Global Export Ready' },
];

const InfrastructureTeaser: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-accent font-bold text-sm tracking-widest uppercase mb-4">The Process</h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold">Standard of Excellence</h3>
          </div>
          <Link to="/infrastructure" className="bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-2 sm:px-6 sm:py-2.5 md:py-3 rounded-full flex items-center gap-2 transition-all font-bold text-xs sm:text-sm">
             Take Virtual Tour <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-white/10" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative group"
              >
                {/* Dot */}
                <div className="w-6 h-6 rounded-full bg-stone-900 border-4 border-stone-800 group-hover:border-accent transition-colors mx-auto md:mx-0 mb-6 relative z-10 hidden md:block" />
                
                <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                   <span className="text-4xl font-bold text-white/10 absolute top-4 right-4">{step.id}</span>
                   <div className="mb-4 text-accent">
                      <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                   <p className="text-stone-400 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureTeaser;
