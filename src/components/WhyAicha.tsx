import { motion } from "motion/react";
import { Sparkles, Heart, HelpCircle } from "lucide-react"; // fallback icons if needed, but we'll use emoji and original layouts nicely

export default function WhyAicha() {
  const cards = [
    {
      id: "client",
      emoji: "🌸",
      title: "One Client at a Time",
      description: "No waiting rooms, no rushing, no noise. Every appointment is entirely yours — Aicha's full attention from start to finish.",
    },
    {
      id: "affordable",
      emoji: "✨",
      title: "Affordable Without Compromise",
      description: "Premium products, precise technique, and stunning results — without the inflated salon price tag. You deserve beautiful nails.",
    },
    {
      id: "studio",
      emoji: "🏡",
      title: "A Private Home Studio",
      description: "Clean, calm, and completely comfortable. A warm feminine space designed to make you feel at ease the moment you walk in.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="why-aicha"
      className="py-24 bg-cream bg-grain relative overflow-hidden"
    >
      {/* Visual wavy separator on top */}
      <div className="absolute top-0 left-0 right-0 h-8 pointer-events-none overflow-hidden select-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-8 text-blush fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V113C64.93,81.18,171.74,84.18,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="why-aicha-header">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-sans text-xs font-bold tracking-widest text-deep-rose uppercase inline-block mb-3"
          >
            ✦ THE AICHA DIFFERENCE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight"
          >
            More than a nail appointment — it's your moment
          </motion.h2>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* Dynamic Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          id="why-aicha-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10"
        >
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.01 }}
              id={`why-card-${card.id}`}
              className="bg-card-bg rounded-[24px] border border-rose-border/50 shadow-md p-8 sm:p-10 flex flex-col justify-between items-start text-left transition-all duration-300 relative group"
            >
              {/* Highlight bar inside card */}
              <div className="absolute top-0 left-8 right-8 h-[3px] bg-gradient-to-r from-dusty-rose to-deep-rose rounded-b-full opacity-60 group-hover:scale-x-105 transition-transform" />

              <div>
                {/* Visual Emoji Icon */}
                <div className="w-14 h-14 bg-blush/60 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-blush shadow-inner transition-colors duration-300">
                  {card.emoji}
                </div>

                {/* Card Title */}
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium mb-4 group-hover:text-deep-rose transition-colors duration-300">
                  {card.title}
                </h3>

                {/* Character rich Description */}
                <p className="font-sans text-sm sm:text-base text-muted-text leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Verified Badge Footer */}
              <div className="mt-8 pt-4 border-t border-rose-border/30 w-full flex items-center justify-between">
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-deep-rose/85 flex items-center">
                  AUTHENTIC AICHA CARE <span className="ml-1 text-xs">✓</span>
                </span>
                <span className="text-xs text-dusty-rose/40 group-hover:text-deep-rose transition-colors">
                  ✦
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Subheading Tagline under the grid */}
        <div className="text-center mt-16" id="why-aicha-tagline">
          <p className="font-serif italic text-charcoal text-xl sm:text-2xl font-medium tracking-wide">
            She won't rush you. She won't cut corners. She'll just nail it.
          </p>
        </div>
      </div>
    </section>
  );
}
