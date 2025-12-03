
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NavChild } from '../types';

interface MegaMenuProps {
  items: NavChild[];
  title: string;
  isOpen: boolean;
  onClose: () => void;
  scrolled?: boolean;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ items, title, isOpen, onClose, scrolled = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, height: 0 }}
      animate={isOpen ? { opacity: 1, y: 0, height: 'auto' } : { opacity: 0, y: -10, height: 0 }}
      exit={{ opacity: 0, y: -10, height: 0 }}
      transition={{ duration: 0.2 }}
      className={`absolute top-full left-0 right-0 border-t shadow-xl overflow-hidden z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl border-stone-100' 
          : 'bg-black/20 backdrop-blur-sm border-white/30'
      }`}
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="grid grid-cols-12 gap-12">
          {/* Menu Title / Intro */}
          <div className={`col-span-3 border-r pr-8 ${
            scrolled ? 'border-stone-100' : 'border-white/30'
          }`}>
            <h3 className={`font-heading font-extrabold text-2xl mb-4 ${
              scrolled ? 'text-primary' : 'text-white'
            }`}>{title}</h3>
            <p className={`text-sm leading-relaxed mb-6 ${
              scrolled ? 'text-stone-500' : 'text-white/80'
            }`}>
              Explore our comprehensive range of {title.toLowerCase()} solutions designed for global industrial standards.
            </p>
            <Link 
              to={title === 'Products' ? '/products' : title === 'Infrastructure' ? '/infrastructure' : title === 'About Us' ? '/about' : '/'}
              onClick={onClose}
              className={`font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all ${
                scrolled ? 'text-accent' : 'text-white'
              }`}
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid Items */}
          <div className="col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={onClose}
                className="group block p-4 rounded-xl hover:bg-primary/30 hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-bold transition-colors ${
                    scrolled 
                      ? 'text-stone-900 group-hover:text-white' 
                      : 'text-white group-hover:text-white'
                  }`}>{item.label}</span>
                  {item.icon && (
                    <item.icon className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity ${
                      scrolled ? 'text-accent' : 'text-white'
                    }`} />
                  )}
                </div>
                {item.desc && (
                  <p className={`text-xs transition-colors ${
                    scrolled 
                      ? 'text-stone-500 group-hover:text-white/90' 
                      : 'text-white/80 group-hover:text-white'
                  }`}>
                    {item.desc}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MegaMenu;
