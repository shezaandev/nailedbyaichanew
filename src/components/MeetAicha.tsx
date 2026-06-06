import { motion } from "motion/react";

interface MeetAichaProps {
  onBookClick: () => void;
}

export default function MeetAicha({ onBookClick }: MeetAichaProps) {
  return (
    <section
      id="meet-aicha"
      className="py-24 bg-cream bg-grain relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Frame with rotate(-2deg) and Polaroid-style white border */}
          <motion.div
            className="lg:col-span-5 flex justify-center py-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div 
              className="relative w-full max-w-[360px] aspect-[3/4] bg-[#FDF0F2] rounded-3xl p-4 shadow-xl border-8 border-white transform -rotate-2 group overflow-hidden"
              style={{ transform: "rotate(-2deg)" }}
            >
              {/* Replace with Aicha's photo */}
              <div className="w-full h-full rounded-2xl relative overflow-hidden">
                <img
                  src="/images/aicha-photo.jpg"
                  alt="Aicha - Founder of Nailed by Aicha"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl"
                />
                
                <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-sm rounded-xl py-2 px-3 text-center border border-white/50">
                  <span className="font-sans text-[10px] font-bold text-deep-rose tracking-wider uppercase block">
                    FOUNDER & LEAD TECH
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            className="lg:col-span-7 text-left space-y-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <div>
              <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] uppercase inline-block mb-3">
                ✦ THE PERSON BEHIND THE POLISH
              </span>
              <h2 className="playfair text-4xl sm:text-5xl text-charcoal font-semibold leading-tight mb-2">
                Hi, I'm Aicha. 🌸
              </h2>
            </div>

            {/* Opening line (Cormorant Garamond style / playfair style italic) */}
            <p className="playfair italic text-xl sm:text-2xl text-deep-rose font-medium leading-relaxed">
              "Every client who sits in my chair gets my absolute best — every single time."
            </p>

            {/* Body text paragraphs */}
            <p className="font-sans text-sm sm:text-base text-muted-text leading-relaxed">
              I started Nailed by Aicha because I wanted to create something different — a space where you're not rushed, not overlooked, and not just another appointment. My home studio in Canley Heights is built around one client at a time, which means when you're here, you have my full focus.
            </p>

            <p className="font-sans text-sm sm:text-base text-muted-text leading-relaxed">
              I specialise in acrylic, gel extensions, and BIAB — and I genuinely love what I do. Whether you come in with a full Pinterest board or just a vague idea, we'll figure it out together and create something you'll be obsessed with.
            </p>

            {/* Closing Line */}
            <p className="font-sans text-xs text-muted-text/80 tracking-wide inline-block border-l-2 border-dusty-rose/40 pl-3">
              Based in Canley Heights, Sydney · Serving clients Mon–Sat
            </p>

            {/* Small row of 3 stat pills */}
            <div className="flex flex-wrap gap-3 pt-2" id="meet-aicha-stats">
              <span className="font-sans text-xs font-semibold bg-[#F9EEF0] hover:bg-[#FCEAEB] transition-colors text-deep-rose px-4 py-2 rounded-full border border-rose-border/40">
                500+ Sets Created
              </span>
              <span className="font-sans text-xs font-semibold bg-[#F9EEF0] hover:bg-[#FCEAEB] transition-colors text-deep-rose px-4 py-2 rounded-full border border-rose-border/40">
                All 5-Star Reviews
              </span>
              <span className="font-sans text-xs font-semibold bg-[#F9EEF0] hover:bg-[#FCEAEB] transition-colors text-deep-rose px-4 py-2 rounded-full border border-rose-border/40">
                Home Studio Since Day One
              </span>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                onClick={onBookClick}
                id="btn-meet-aicha-book"
                className="bg-deep-rose hover:bg-deep-rose/95 text-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-10 rounded-full shadow-lg transition-all duration-300 transform active:scale-95"
              >
                Book with Aicha &rarr;
              </button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
