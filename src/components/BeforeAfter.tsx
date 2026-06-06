import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

interface SliderCardProps {
  beforeImg: string;
  afterImg: string;
  caption: string;
}

function BeforeAfterCard({ beforeImg, afterImg, caption }: SliderCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Pointer event mathematics helper
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging && e.buttons !== 1) return; // safeguard
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
    // Directly set initial position on click too
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(percentage);
    }
  };

  useEffect(() => {
    const handleGlobalUp = () => setIsDragging(false);
    window.addEventListener("pointerup", handleGlobalUp);
    return () => window.removeEventListener("pointerup", handleGlobalUp);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="w-full aspect-[4/3] rounded-3xl relative overflow-hidden select-none cursor-ew-resize border border-rose-border/40 bg-[#FFF5F6] shadow-md touch-none"
        style={{ touchAction: "none" }}
      >
        {/* BEFORE IMAGE */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 overflow-hidden">
          <img
            src={beforeImg}
            alt="Before Nails Transformation"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="relative z-10 font-sans text-[10px] tracking-widest font-extrabold text-muted-text/90 bg-white/80 backdrop-blur-sm self-start px-3 py-1 rounded-full border border-white/40 uppercase">
            Before
          </div>
          <div className="relative z-10 text-center w-full pb-8">
            <span className="playfair italic text-white/90 text-lg sm:text-xl font-bold select-none drop-shadow-md">BEFORE THE ART</span>
          </div>
        </div>

        {/* AFTER IMAGE with Clip Path reveal */}
        <div 
          className="absolute inset-0 flex flex-col justify-between p-6 overflow-hidden pointer-events-none transition-all duration-75 z-10"
          style={{ 
            clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)` 
          }}
        >
          <img
            src={afterImg}
            alt="After Nails Transformation"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="relative z-10 font-sans text-[10px] tracking-widest font-extrabold text-[#9B4F5A] bg-white/95 self-end px-3 py-1 rounded-full shadow-md border border-[#FFF0F2] uppercase pointer-events-none">
            After
          </div>
          <div className="relative z-10 text-center w-full pb-8 pointer-events-none">
            <span className="playfair italic text-white/95 text-lg sm:text-xl font-bold select-none drop-shadow-md">THE AICHA GLOW 💅</span>
          </div>
        </div>

        {/* DRAGGABLE CENTER SLIDER BAR */}
        <div 
          className="absolute top-0 bottom-0 w-[4px] bg-deep-rose cursor-ew-resize flex items-center justify-center transition-all duration-75"
          style={{ left: `calc(${sliderPos}% - 2px)` }}
        >
          {/* Slider Circular Handle with ⇔ arrows */}
          <div className="w-10 h-10 rounded-full bg-white border-2 border-deep-rose shadow-lg flex items-center justify-center text-deep-rose font-sans text-xs font-bold font-mono group-hover:scale-105 transition-transform">
            ⇔
          </div>
        </div>
      </div>
      
      {/* Small Caption below each card */}
      <p className="playfair italic text-charcoal/80 text-sm sm:text-base font-medium mt-4 text-center">
        "{caption}"
      </p>
    </div>
  );
}

export default function BeforeAfter() {
  const sliders = [
    {
      beforeImg: "/images/before-set-1.jpg",
      afterImg: "/images/after-set-1.jpg",
      caption: "Natural nails to a full acrylic set"
    },
    {
      beforeImg: "/images/before-set-2.jpg",
      afterImg: "/images/after-set-2.jpg",
      caption: "Grown-out set to a fresh rebalance"
    },
    {
      beforeImg: "/images/before-set-3.jpg",
      afterImg: "/images/after-set-3.jpg",
      caption: "Bare nails to BIAB Builder Gel"
    }
  ];

  return (
    <section 
      id="before-after" 
      className="py-24 bg-blush bg-grain relative overflow-hidden border-t border-rose-border/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="before-after-header">
          <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] bg-white px-4 py-1.5 rounded-full border border-rose-border/40 uppercase inline-block mb-3">
            ✦ THE AICHA EFFECT
          </span>
          <h2 className="playfair italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            See the difference. 🤍
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-3 max-w-xl mx-auto leading-relaxed">
            Real transformations from the studio — swipe to reveal.
          </p>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* Cards container: side-by-side on desktop, touch scroll on mobile */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          id="before-after-grid"
        >
          {sliders.map((slider, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="snap-start min-w-[280px] sm:min-w-[340px] md:min-w-0"
            >
              <BeforeAfterCard 
                beforeImg={slider.beforeImg}
                afterImg={slider.afterImg}
                caption={slider.caption}
              />
            </motion.div>
          ))}
        </div>

        <p className="text-center font-sans text-xs text-muted-text/80 mt-6 italic">
          * Drag or tap the ⇔ slider handle left and right on each set to reveal the final set.
        </p>

      </div>
    </section>
  );
}
