import { motion } from "motion/react";
import { Star } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
  onSeeServicesClick: () => void;
}

export default function Hero({ onBookClick, onSeeServicesClick }: HeroProps) {
  // Stagger wrapper
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  // Upwards motion for textual pieces
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-cream bg-grain overflow-hidden animate-fade-in"
    >
      {/* Elegantly styled diagonal dot grid background */}
      <div className="absolute inset-0 dot-grid -z-10 pointer-events-none" />

      {/* Aesthetic blurry backdrop shapes */}
      <div className="absolute top-20 right-[-10%] w-[50vw] h-[50vw] rounded-full bg-dusty-rose/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-deep-rose/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Copy & Calls-To-Action (60%) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
            id="hero-content"
          >
            {/* Pill Label */}
            <motion.div
              variants={itemVariants}
              id="hero-badge"
              className="inline-flex items-center gap-2 bg-blush text-deep-rose px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest mb-6 w-fit border border-rose-border"
            >
              <span>🌸 CANLEY HEIGHTS' SWEETEST NAIL STUDIO</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              id="hero-headline"
              className="playfair text-4xl sm:text-6xl lg:text-7xl leading-[1.1] mb-8 text-charcoal font-semibold"
            >
              Come in with an idea. <br />Leave absolutely <span className="text-deep-rose">obsessed.</span>
            </motion.h1>

            {/* Subtext description */}
            <motion.p
              variants={itemVariants}
              id="hero-subtext"
              className="font-sans text-[17px] text-muted-text max-w-lg mb-10 leading-relaxed"
            >
              A private home studio in Canley Heights where every client gets Aicha's undivided attention — and nails they can't stop staring at.
            </motion.p>

            {/* Interactive CTA Buttons */}
            <motion.div
              variants={itemVariants}
              id="hero-ctas"
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBookClick}
                id="hero-book-button"
                className="bg-deep-rose text-white px-10 py-4 rounded-full text-sm font-bold shadow-lg shadow-rose-900/10 hover:bg-deep-rose/95 transition-all flex items-center justify-center space-x-2"
              >
                <span>Let's create something beautiful &rarr;</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSeeServicesClick}
                id="hero-services-button"
                className="border-2 border-dusty-rose text-dusty-rose hover:text-deep-rose px-10 py-4 rounded-full text-sm font-bold shadow-sm transition-all text-center"
              >
                SEE SERVICES
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side: Layered Architectural Composition (40%) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5 relative flex items-center justify-center py-16 px-10 sm:p-12 w-full max-w-sm sm:max-w-md mx-auto"
            id="hero-media-wrapper"
          >
            {/* 3 scattered small SVG sparkle icons */}
            {/* Sparkle 1 (16px) */}
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 0.1 }}
              className="absolute top-[10%] left-[10px] sm:left-[-15px] lg:left-[-25px] z-30 w-4 h-4 text-dusty-rose"
            >
              <svg className="w-full h-full fill-current animate-pulse" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
              </svg>
            </motion.div>

            {/* Sparkle 2 (12px) */}
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 0.7 }}
              className="absolute top-[35%] right-[15px] sm:right-[-20px] lg:right-[-35px] z-30 w-3 h-3 text-dusty-rose"
            >
              <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
              </svg>
            </motion.div>

            {/* Sparkle 3 (10px) */}
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1.3 }}
              className="absolute bottom-[20%] right-[30px] sm:right-0 lg:right-[-10px] z-30 w-2.5 h-2.5 text-dusty-rose"
            >
              <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
              </svg>
            </motion.div>

            {/* Base layer — Arch frame */}
            <div
              id="hero-arch-container"
              style={{ borderRadius: "50% 50% 0 0 / 60% 60% 0 0" }}
              className="relative w-[220px] h-[300px] lg:w-[280px] lg:h-[380px] bg-white border-8 border-white shadow-[0_20px_60px_rgba(155,79,90,0.20)] overflow-hidden z-10"
            >
              {/* Replace with Aicha's best nail photo — ideally a close-up of a full set */}
              <img
                src="/images/hero-studio.jpg"
                alt="Nailed by Aicha Signature Set"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Subtle background overlay to ensure contrast and depth */}
              <div className="absolute inset-0 bg-black/5 z-10" />

              {/* Center text badge */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-4 py-2 shadow-md z-20 text-center transition-opacity duration-300 hover:opacity-0 cursor-default select-none whitespace-nowrap"
              >
                {/* Remove this badge once real photos are added */}
                <span className="font-sans text-[11px] font-semibold text-charcoal tracking-[0.08em] uppercase">
                  YOUR DREAM SET HERE
                </span>
              </div>
            </div>

            {/* Floating polaroid card */}
            <motion.div
              initial={{ opacity: 0, rotate: 8, y: -20 }}
              animate={{ opacity: 1, rotate: 4, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              id="hero-floating-polaroid"
              className="absolute top-[-15px] sm:top-[-20px] right-[-10px] sm:right-[-25px] lg:right-[-30px] bg-white w-[130px] lg:w-[160px] p-2 pb-5 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] z-20 flex flex-col"
            >
              {/* Inside: nail image */}
              <div className="h-[90px] lg:h-[120px] rounded-lg mb-2 relative overflow-hidden flex items-center justify-center">
                <img
                  src="/images/hero-polaroid.jpg"
                  alt="Signature BIAB Set"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-1.5 left-1.5 text-[8px] bg-[#C9848D] text-white font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm z-30">
                  ✦ BEST SELLER
                </span>
              </div>
              <p className="cormorant italic text-[14px] text-center text-charcoal font-medium pt-1.5 pb-1">
                Signature BIAB
              </p>
            </motion.div>

            {/* Floating review card */}
            <motion.div
              initial={{ opacity: 0, rotate: 0, x: -20 }}
              animate={{ opacity: 1, rotate: -2, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              id="hero-floating-review"
              className="absolute bottom-[-20px] sm:bottom-[-10px] left-[-15px] sm:left-[-20px] bg-[#C9848D] text-white p-5 rounded-2xl shadow-[0_8px_30px_rgba(155,79,90,0.25)] w-[200px] lg:w-[240px] text-left z-20"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-2.5 text-[#F5C842] text-[16px]">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p className="cormorant italic text-[14px] text-white leading-snug mb-3">
                "Aicha is so talented and always makes sure you're comfortable. Will definitely be back!"
              </p>
              <div className="font-sans text-[11px] text-white/90 tracking-[0.1em] uppercase font-bold">
                — SAPHIAH S.
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
