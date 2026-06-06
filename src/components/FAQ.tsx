import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "Do I need to remove my current set before booking?",
      answer: "If your current set is from another salon, yes — Aicha doesn't work over other techs' sets as they require a proper soak-off first. You can add the Soak Off service (A$20) when booking, or have it removed beforehand."
    },
    {
      id: 2,
      question: "What's the difference between BIAB and acrylic?",
      answer: "BIAB (Builder in a Bottle) is applied directly over your natural nails with no tips — it's perfect if you want to grow your nails out with a little extra strength and structure. Acrylic uses tips to create length and is ideal if you want a more dramatic extension. Not sure which suits you? The Style Finder above can help, or just mention it when booking."
    },
    {
      id: 3,
      question: "How long will my set last?",
      answer: "Most sets last 2–3 weeks before needing an infill. A rebalance is recommended at the 4–5 week mark. Going longer risks lifting and breakage, so booking ahead keeps your nails looking their best."
    },
    {
      id: 4,
      question: "What happens if I'm running late?",
      answer: "More than 15 minutes late and your appointment may need to be cancelled — this is to protect the next client's time. Please message Aicha if you're running behind so she can let you know if there's still time."
    },
    {
      id: 5,
      question: "Can I bring nail inspo photos?",
      answer: "Absolutely — please do! A Pinterest board, Instagram saves, or even a screenshot works perfectly. The more reference you bring, the better Aicha can match your vision."
    },
    {
      id: 6,
      question: "Do you do kids' nails?",
      answer: "The studio is currently set up for adult clients only. Feel free to DM Aicha on Instagram if you have a specific request."
    },
    {
      id: 7,
      question: "Is parking available?",
      answer: "Yes — street parking is available on Earl Street and surrounding roads. The studio is at 50 Earl Street, Canley Heights NSW 2166."
    },
    {
      id: 8,
      question: "How far in advance should I book?",
      answer: "Aicha's slots fill up quickly, especially on Fridays and Saturdays. Booking at least 1–2 weeks ahead is recommended. If you're a returning client, try to book your next appointment before you leave."
    }
  ];

  return (
    <section 
      id="faq" 
      className="py-24 bg-[#FCF8F6] bg-grain relative overflow-hidden border-t border-rose-border/30"
    >
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header content */}
        <div className="text-center mb-16" id="faq-header">
          <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] bg-white px-4 py-1.5 rounded-full border border-rose-border/40 uppercase inline-block mb-3">
            ✦ GOOD QUESTION
          </span>
          <h2 className="playfair italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            Everything you were about to DM her. 😄
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-3 max-w-xl mx-auto leading-relaxed">
            Aicha gets these questions a lot — so here are the answers upfront.
          </p>
        </div>

        {/* Accordions Container */}
        <div 
          className="border border-rose-border/40 rounded-3xl bg-white shadow-lg shadow-rose-950/[0.02] overflow-hidden" 
          id="faq-accordion-wrapper"
        >
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div 
                key={item.id} 
                className={`border-b border-rose-border/30 last:border-none transition-colors duration-200 ${
                  isOpen ? "bg-[#FFF8F8]" : "hover:bg-[#FFFBFB]"
                }`}
                id={`faq-item-${item.id}`}
              >
                {/* Header Action Trigger button */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-6 px-6 sm:px-8 flex items-center justify-between gap-4 text-left focus:outline-none transition-all cursor-pointer"
                  id={`faq-trigger-${item.id}`}
                >
                  <span className="font-sans text-sm sm:text-base font-semibold text-charcoal pr-4">
                    {item.question}
                  </span>
                  
                  {/* Plus / Minus Circular indicator */}
                  <div 
                    className={`w-6 h-6 rounded-full border border-rose-border/60 flex items-center justify-center shrink-0 text-deep-rose transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-[#9B4F5A] border-[#9B4F5A] text-white" : ""
                    }`}
                  >
                    <span className="text-sm font-bold select-none leading-none">
                      +
                    </span>
                  </div>
                </button>

                {/* Animated expandable panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 px-6 sm:px-8 pt-1 text-xs sm:text-sm text-muted-text leading-relaxed font-sans border-t border-rose-border/10">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
