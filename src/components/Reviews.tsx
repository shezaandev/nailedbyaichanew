import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { reviews } from "../data/reviews";

export default function Reviews() {
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  // Auto-rotating timer for mobile carousel (rotates every 5 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveMobileIdx((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="reviews"
      className="py-24 bg-blush bg-grain relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="reviews-header">
          <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] uppercase inline-block mb-3">
            ✦ CLIENT LOVE
          </span>
          <h2 className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            "They said it better than we ever could."
          </h2>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* Desktop static layout (visible on sm and up) */}
        <div id="reviews-desktop-grid" className="hidden sm:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, idx) => {
            let gridClass = "sm:col-span-1 md:col-span-2";
            if (idx === 3) {
              gridClass = "sm:col-span-1 md:col-span-2 md:col-start-2";
            } else if (idx === 4) {
              gridClass = "sm:col-span-2 md:col-span-2 md:col-start-4";
            }

            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ rotate: 0, scale: 1.025, y: -4 }}
                id={`review-card-desktop-${review.id}`}
                className={`bg-deep-rose text-warm-white p-8 rounded-[24px] polaroid-shadow border border-[#9b4f5a] flex flex-col justify-between min-h-[220px] transition-all duration-300 ${gridClass}`}
              >
                <div>
                  {/* 5-Star Row */}
                  <div className="flex text-amber-300 space-x-1.5 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="stroke-none" />
                    ))}
                  </div>

                  {/* Review Message Text in Cormorant Garamond italic */}
                  <p className="font-sub italic font-medium text-lg leading-relaxed text-pink-50 mb-6 antialiased">
                    "{review.text}"
                  </p>
                </div>

                {/* Subtext Footer */}
                <div className="flex items-center justify-between border-t border-white/20 pt-4 mt-auto">
                  <span className="font-serif text-sm tracking-wide font-medium text-pink-200">
                    {review.name}{review.date ? ` — ${review.date}` : ""}
                  </span>
                  <span className="font-sans text-[10px] tracking-widest bg-warm-white/10 px-2.5 py-1 rounded-full text-warm-white font-medium">
                    ✓ VERIFIED CLIENT
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile carousel layout (visible on mobile only) */}
        <div id="reviews-mobile-carousel" className="block sm:hidden max-w-sm mx-auto relative px-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileIdx}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              id={`review-card-mobile-${reviews[activeMobileIdx].id}`}
              className="bg-deep-rose text-warm-white p-7 rounded-[24px] polaroid-shadow border border-[#9b4f5a] flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="flex text-amber-300 space-x-1.5 mb-4 justify-center">
                  {Array.from({ length: reviews[activeMobileIdx].rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="stroke-none" />
                  ))}
                </div>

                <p className="font-sub italic font-medium text-lg leading-relaxed text-pink-50 text-center mb-6 antialiased">
                  "{reviews[activeMobileIdx].text}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/20 pt-4">
                <span className="font-serif text-sm tracking-wide font-medium text-pink-200">
                  {reviews[activeMobileIdx].name}{reviews[activeMobileIdx].date ? ` — ${reviews[activeMobileIdx].date}` : ""}
                </span>
                <span className="font-sans text-[9px] tracking-wider bg-warm-white/10 px-2.5 py-1 rounded-full text-warm-white font-medium">
                  ✓ VERIFIED CLIENT
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Dot Indicators */}
          <div className="flex justify-center space-x-2.5 mt-8" id="carousel-dots">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMobileIdx(idx)}
                id={`carousel-dot-${idx}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeMobileIdx === idx
                    ? "bg-deep-rose scale-125 px-2 rounded-lg"
                    : "bg-dusty-rose/40 hover:bg-dusty-rose"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
