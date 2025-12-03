import React, { useState, useEffect, useRef, useMemo } from 'react';

interface AIImageProps {
  prompt: string;
  alt: string;
  className?: string;
  aspectRatio?: "1:1" | "3:4" | "4:3" | "16:9";
}

// Curated stock images with multiple fallback sources
// Using verified Unsplash photo IDs and reliable fallbacks
const STOCK_IMAGES: Record<string, string[]> = {
  // Hero & Texture - multiple fallbacks per category
  'hero_texture': [
    "https://images.unsplash.com/photo-1620052086204-c3c2595dc0c4?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=10",
    "https://via.placeholder.com/1920x1080/8B7355/FFFFFF?text=Texture"
  ],
  'coir_texture_detailed': [
    "https://images.unsplash.com/photo-1605000797499-95a059c94b68?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=11",
    "https://via.placeholder.com/1920x1080/A0826D/FFFFFF?text=Coir+Fiber"
  ],
  
  // Factory & Machinery
  'factory_wide': [
    "https://images.unsplash.com/photo-1565514020176-87d27e366120?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=20",
    "https://via.placeholder.com/1920x1080/4A5568/FFFFFF?text=Factory"
  ],
  'machinery_detail': [
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=21",
    "https://via.placeholder.com/1920x1080/2D3748/FFFFFF?text=Machinery"
  ],
  'industrial_automation': [
    "https://images.unsplash.com/photo-1581093588401-fbb0736d9438?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=22",
    "https://via.placeholder.com/1920x1080/1A202C/FFFFFF?text=Automation"
  ],
  'aerial_factory': [
    "https://images.unsplash.com/photo-1494412574643-35d324698420?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=23",
    "https://via.placeholder.com/1920x1080/2C5282/FFFFFF?text=Aerial+View"
  ],
  'yard_operations': [
    "https://images.unsplash.com/photo-1532634922-8fe0b757fb13?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=24",
    "https://via.placeholder.com/1920x1080/68D391/FFFFFF?text=Yard"
  ],
  'baling_process': [
    "https://images.unsplash.com/photo-1581093588401-fbb0736d9438?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=25",
    "https://via.placeholder.com/1920x1080/4A5568/FFFFFF?text=Baling"
  ],
  
  // Products
  'coir_product': [
    "https://images.unsplash.com/photo-1605000797499-95a059c94b68?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=30",
    "https://via.placeholder.com/1920x1080/A0826D/FFFFFF?text=Coir+Product"
  ],
  'cocopeat_block': [
    "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=31",
    "https://via.placeholder.com/1920x1080/744210/FFFFFF?text=Cocopeat"
  ],
  'cocopeat_detailed': [
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=32",
    "https://via.placeholder.com/1920x1080/744210/FFFFFF?text=Cocopeat+Block"
  ],
  
  // Logistics
  'shipping_container': [
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=40",
    "https://via.placeholder.com/1920x1080/2C5282/FFFFFF?text=Shipping"
  ],
  'port_logistics': [
    "https://images.unsplash.com/photo-1494412574643-35d324698420?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=41",
    "https://via.placeholder.com/1920x1080/2C5282/FFFFFF?text=Port"
  ],
  
  // People & Agriculture
  'founders': [
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=50",
    "https://via.placeholder.com/1920x1080/4A5568/FFFFFF?text=Team"
  ],
  'farm': [
    "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=51",
    "https://via.placeholder.com/1920x1080/68D391/FFFFFF?text=Farm"
  ],
  'coconut_farm': [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=52",
    "https://via.placeholder.com/1920x1080/68D391/FFFFFF?text=Coconut+Farm"
  ],
  'sustainable_agriculture': [
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=53",
    "https://via.placeholder.com/1920x1080/48BB78/FFFFFF?text=Sustainable"
  ],
  
  // Business & Office
  'modern_office': [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
    "https://picsum.photos/1920/1080?random=60",
    "https://via.placeholder.com/1920x1080/4A5568/FFFFFF?text=Office"
  ],
  'logo_icon': [
    "https://images.unsplash.com/photo-1605000797499-95a059c94b68?auto=format&fit=crop&w=400&q=80",
    "https://picsum.photos/400/400?random=1",
    "https://via.placeholder.com/400x400/A0826D/FFFFFF?text=Logo"
  ],
};

const getStockImage = (prompt: string): string[] => {
  const p = prompt.toLowerCase();
  
  // Priority-ordered matching (most specific first)
  
  // Aerial views (must check before general factory/port)
  if (p.includes('aerial') || p.includes('aerial view') || p.includes('drone') || p.includes('overhead')) {
    if (p.includes('factory') || p.includes('facility') || p.includes('industrial')) return STOCK_IMAGES.aerial_factory;
    if (p.includes('port') || p.includes('logistics') || p.includes('shipping')) return STOCK_IMAGES.port_logistics;
    return STOCK_IMAGES.aerial_factory;
  }
  
  // Sustainable/eco-friendly themes
  if (p.includes('sustainable') || p.includes('eco-friendly') || p.includes('green revolution')) {
    if (p.includes('farm') || p.includes('agriculture') || p.includes('field')) return STOCK_IMAGES.sustainable_agriculture;
    if (p.includes('coconut') || p.includes('plantation')) return STOCK_IMAGES.coconut_farm;
    return STOCK_IMAGES.sustainable_agriculture;
  }
  
  // Coconut farm specific
  if (p.includes('coconut farm') || p.includes('coconut plantation') || p.includes('palm trees')) {
    return STOCK_IMAGES.coconut_farm;
  }
  
  // Modern office/business
  if (p.includes('modern office') || (p.includes('business') && (p.includes('office') || p.includes('environment'))) || (p.includes('professional') && p.includes('office'))) {
    return STOCK_IMAGES.modern_office;
  }
  
  // Detailed textures (check before general texture)
  if (p.includes('extreme close up') || p.includes('macro') || p.includes('detailed texture') || (p.includes('close up') && p.includes('coir'))) {
    if (p.includes('coir') || p.includes('fibre') || p.includes('fiber')) return STOCK_IMAGES.coir_texture_detailed;
    return STOCK_IMAGES.hero_texture;
  }
  
  // Industrial automation (specific equipment)
  if (p.includes('automation') || p.includes('automated') || p.includes('robotic') || (p.includes('industrial') && (p.includes('machine') || p.includes('equipment')))) {
    if (p.includes('sifting') || p.includes('screening') || p.includes('separat')) return STOCK_IMAGES.machinery_detail;
    if (p.includes('baling') || p.includes('compress') || p.includes('press')) return STOCK_IMAGES.baling_process;
    if (p.includes('close') || p.includes('detail') || p.includes('macro')) return STOCK_IMAGES.industrial_automation;
    return STOCK_IMAGES.factory_wide;
  }
  
  // Cocopeat detailed (check before general cocopeat)
  if ((p.includes('cocopeat') || p.includes('peat')) && (p.includes('block') || p.includes('compressed') || p.includes('detailed'))) {
    return STOCK_IMAGES.cocopeat_detailed;
  }
  
  // Cocopeat general
  if (p.includes('cocopeat') || p.includes('peat') || (p.includes('soil') && p.includes('block'))) {
    return STOCK_IMAGES.cocopeat_block;
  }
  
  // Coir products
  if (p.includes('coir') || p.includes('fibre') || p.includes('fiber') || p.includes('bundle') || p.includes('bale')) {
    return STOCK_IMAGES.coir_product;
  }
  
  // Factory and facility
  if (p.includes('factory') || p.includes('facility') || p.includes('manufacturing')) {
    return STOCK_IMAGES.factory_wide;
  }
  
  // Yard operations
  if (p.includes('yard') || p.includes('piles') || p.includes('bulk loading') || p.includes('husk intake')) {
    return STOCK_IMAGES.yard_operations;
  }
  
  // Machinery detail
  if (p.includes('sifting') || p.includes('screening') || p.includes('machine processing') || p.includes('industrial machine')) {
    return STOCK_IMAGES.machinery_detail;
  }
  
  // Baling process
  if (p.includes('baling') || p.includes('compress') || p.includes('hydraulic press')) {
    return STOCK_IMAGES.baling_process;
  }
  
  // Shipping and logistics
  if (p.includes('shipping') || p.includes('loading') || (p.includes('truck') && !p.includes('port')) || (p.includes('container') && !p.includes('port'))) {
    return STOCK_IMAGES.shipping_container;
  }
  
  // Port and export logistics
  if (p.includes('port') || (p.includes('logistics') && p.includes('export')) || p.includes('global dispatch')) {
    return STOCK_IMAGES.port_logistics;
  }
  
  // Founders and people
  if (p.includes('founders') || p.includes('people') || p.includes('team') || p.includes('portrait') || (p.includes('professional') && (p.includes('men') || p.includes('business')))) {
    return STOCK_IMAGES.founders;
  }
  
  // Farm and agriculture
  if (p.includes('farm') || p.includes('agriculture') || p.includes('field') || p.includes('plantation')) {
    if (p.includes('coconut')) return STOCK_IMAGES.coconut_farm;
    return STOCK_IMAGES.farm;
  }
  
  // General texture fallback
  if (p.includes('texture') || p.includes('material') || p.includes('organic')) {
    return STOCK_IMAGES.hero_texture;
  }
  
  // Default fallback
  return STOCK_IMAGES.hero_texture;
};

const AIImage: React.FC<AIImageProps> = ({ prompt, alt, className, aspectRatio = "16:9" }) => {
  // Memoize imageSources to prevent infinite re-renders
  const imageSources = useMemo(() => getStockImage(prompt), [prompt]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgSrc, setImgSrc] = useState(imageSources[0]);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const imageSourcesRef = useRef(imageSources);
  
  // Update ref when imageSources changes
  useEffect(() => {
    imageSourcesRef.current = imageSources;
  }, [imageSources]);
  
  // Reset when prompt changes
  useEffect(() => {
    setCurrentIndex(0);
    setImgSrc(imageSources[0]);
    setIsLoaded(false);
  }, [prompt, imageSources]);
  
  const handleError = () => {
    // Try next fallback - use ref to get latest imageSources
    const currentSources = imageSourcesRef.current;
    if (currentIndex < currentSources.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setImgSrc(currentSources[nextIndex]);
      setIsLoaded(false);
    }
  };
  
  const handleLoad = () => {
    setIsLoaded(true);
    // Ensure image is visible
    if (imgRef.current) {
      imgRef.current.style.opacity = '1';
      imgRef.current.style.visibility = 'visible';
    }
  };
  
  // Default classes to ensure proper sizing
  const defaultClasses = "w-full h-full object-cover";
  const finalClassName = className || defaultClasses;
  
  return (
    <>
      {/* Loading placeholder - only show if not loaded */}
      {!isLoaded && (
        <div 
          className={`${finalClassName} bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400 animate-pulse`}
          aria-hidden="true"
          style={{ 
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />
      )}
      <img 
        ref={imgRef}
        src={imgSrc} 
        alt={alt} 
        className={finalClassName}
        loading={prompt.toLowerCase().includes('hero') || prompt.toLowerCase().includes('extreme close') ? "eager" : "lazy"}
        onError={handleError}
        onLoad={handleLoad}
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.2s ease-in',
          display: 'block'
        }}
      />
    </>
  );
};

export default AIImage;
