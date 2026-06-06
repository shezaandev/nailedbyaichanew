import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Answer = {
  length: 'short' | 'medium' | 'long' | 'open';
  vibe: 'minimal' | 'feminine' | 'bold' | 'creative';
  occasion: 'everyday' | 'event' | 'infill' | 'firsttime';
};

interface StyleFinderProps {
  onBookService: (serviceName: string) => void;
}

function getRecommendation(answers: Answer) {
  // INFILL — always override if they just need maintenance
  if (answers.occasion === 'infill') {
    if (answers.vibe === 'minimal' || answers.length === 'short') {
      return {
        serviceName: 'BIAB – Builder Gel Infill',
        price: 'from A$45',
        duration: '50 min',
        badge: 'MAINTENANCE',
        description: 'Keep your builder gel set looking freshly done. Precise, seamless, and always worth it.',
        tip: 'Make sure your current set is 2–3 weeks old for the best infill result.'
      };
    }
    return {
      serviceName: 'Acrylic Infill',
      price: 'from A$55',
      duration: '1 hr 30 min',
      badge: 'MAINTENANCE',
      description: 'Refill the regrowth area and bring your acrylic set back to life. For sets within 2–3 weeks.',
      tip: 'If your set is older than 4 weeks, a Rebalance may serve you better.'
    };
  }

  // FIRST TIME
  if (answers.occasion === 'firsttime') {
    if (answers.length === 'short' || answers.vibe === 'minimal') {
      return {
        serviceName: 'BIAB – Builder Gel',
        price: 'from A$55',
        duration: '1 hr',
        badge: 'NATURAL NAILS',
        description: 'The perfect first set. Applied over your natural nails — no tips, no drama. Builds strength while looking beautiful.',
        tip: 'Great if you want to grow your natural nails out with a little help.'
      };
    }
    return {
      serviceName: 'Acrylic Full Set',
      price: 'from A$60',
      duration: '1 hr 30 min',
      badge: 'CLASSIC',
      description: 'The best starting point for extensions. Strong, sculpted, and shaped entirely to your vision.',
      tip: 'Bring a few inspo photos — Aicha will work with your ideas to create the perfect first set.'
    };
  }

  // SPECIAL EVENT
  if (answers.occasion === 'event') {
    if (answers.vibe === 'bold' || answers.vibe === 'creative') {
      return {
        serviceName: 'Full Set – Boujee Designs',
        price: 'from A$100',
        duration: '2 hr',
        badge: 'LUXURY',
        description: 'Multi-element nail art for your most important moments. French, 3D art, gems, encapsulation, hand-drawn — the full experience.',
        tip: 'Book well in advance for events — these slots fill up fast.'
      };
    }
    return {
      serviceName: 'Full Set – Basic Designs',
      price: 'from A$80',
      duration: '2 hr',
      badge: 'CREATIVE',
      description: '2–4 nails of beautiful nail art — marble, chrome, glitters — without going overboard. Elegant and event-ready.',
      tip: 'Perfect for weddings, birthdays, or any occasion where your hands will be noticed.'
    };
  }

  // EVERYDAY — SHORT/MINIMAL
  if (answers.length === 'short' && (answers.vibe === 'minimal' || answers.vibe === 'feminine')) {
    return {
      serviceName: 'BIAB – Builder Gel',
      price: 'from A$55',
      duration: '1 hr',
      badge: 'NATURAL NAILS',
      description: 'Durable, self-levelling, and applied over natural nails only. Ideal for growing your nails while keeping them beautiful.',
      tip: 'No tips needed — this one works with your natural nails, not against them.'
    };
  }

  // EVERYDAY — LONG/BOLD
  if (answers.length === 'long' && answers.vibe === 'bold') {
    return {
      serviceName: 'Gel X Set',
      price: 'from A$80',
      duration: '1 hr 30 min',
      badge: 'POPULAR',
      description: 'Soft gel extensions that come pre-shaped. Lightweight, flexible, and naturally beautiful with real length.',
      tip: 'Great for dramatic length that still feels comfortable to wear every day.'
    };
  }

  // CREATIVE/ARTISTIC
  if (answers.vibe === 'creative' || answers.vibe === 'bold') {
    return {
      serviceName: 'Full Set – Basic Designs',
      price: 'from A$80',
      duration: '2 hr',
      badge: 'CREATIVE',
      description: 'Express yourself with 2–4 nails of nail art — marble, chrome, glitters, and more.',
      tip: 'Save your inspo to your camera roll before your appointment.'
    };
  }

  // MEDIUM/FEMININE — DEFAULT EVERYDAY
  if (answers.vibe === 'feminine' || answers.length === 'medium') {
    return {
      serviceName: 'Acrylic Full Set',
      price: 'from A$60',
      duration: '1 hr 30 min',
      badge: 'CLASSIC',
      description: 'Clean, sculpted acrylic shaped entirely to your vision. Strong, smooth, and stunning — the foundation of every great nail journey.',
      tip: 'The most versatile service — works for any length, any shape, any style.'
    };
  }

  // FALLBACK
  return {
    serviceName: 'Gel X Set',
    price: 'from A$80',
    duration: '1 hr 30 min',
    badge: 'POPULAR',
    description: 'Soft gel extensions that are lightweight, flexible, and appropriate for natural nails. A crowd favourite for a reason.',
    tip: 'A great all-rounder if you\'re still figuring out your nail style.'
  };
}

export default function StyleFinder({ onBookService }: StyleFinderProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 'result'>(1);
  const [answers, setAnswers] = useState<{
    length: string | null;
    vibe: string | null;
    occasion: string | null;
  }>({ length: null, vibe: null, occasion: null });
  const [recommendation, setRecommendation] = useState<ReturnType<typeof getRecommendation> | null>(null);

  const handleContinue = () => {
    if (step === 3) {
      const result = getRecommendation(answers as Answer);
      setRecommendation(result);
      setStep('result');
    } else {
      setStep((prev) => ((prev as number) + 1) as 1 | 2 | 3);
    }
  };

  const handleBack = () => {
    if (step === 'result') setStep(3);
    else setStep((prev) => ((prev as number) - 1) as 1 | 2 | 3);
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({ length: null, vibe: null, occasion: null });
    setRecommendation(null);
  };

  const isCurrentStepSelected = () => {
    if (step === 1) return answers.length !== null;
    if (step === 2) return answers.vibe !== null;
    if (step === 3) return answers.occasion !== null;
    return false;
  };

  const selectOption = (val: string) => {
    if (step === 1) setAnswers({ ...answers, length: val });
    if (step === 2) setAnswers({ ...answers, vibe: val });
    if (step === 3) setAnswers({ ...answers, occasion: val });
  };

  const questions = {
    1: {
      text: "How do you like your nails?",
      options: [
        { emoji: "🌿", label: "Short & natural", subtext: "Close to the nail bed, clean look", val: "short" },
        { emoji: "✨", label: "Medium with shape", subtext: "Almond, oval or square length", val: "medium" },
        { emoji: "💅", label: "Long & dramatic", subtext: "Extensions, length, presence", val: "long" },
        { emoji: "🤷‍♀️", label: "I'm open to suggestions", subtext: "Aicha can recommend", val: "open" }
      ]
    },
    2: {
      text: "What's the vibe you're going for?",
      options: [
        { emoji: "🤍", label: "Clean & minimal", subtext: "Neutral, understated, elegant", val: "minimal" },
        { emoji: "🌸", label: "Soft & feminine", subtext: "Blush tones, delicate details", val: "feminine" },
        { emoji: "🔥", label: "Bold & statement", subtext: "Something people will notice", val: "bold" },
        { emoji: "🎨", label: "Creative & artistic", subtext: "Unique designs, nail art, expression", val: "creative" }
      ]
    },
    3: {
      text: "What's bringing you in?",
      options: [
        { emoji: "📅", label: "Everyday wear", subtext: "I want nails that last through anything", val: "everyday" },
        { emoji: "💍", label: "Special event", subtext: "Wedding, birthday, formal occasion", val: "event" },
        { emoji: "🔄", label: "Maintenance infill", subtext: "My current set needs a refresh", val: "infill" },
        { emoji: "🆕", label: "First time", subtext: "Never had a professional set before", val: "firsttime" }
      ]
    }
  };

  return (
    <section 
      id="style-finder" 
      className="py-20 md:py-24 bg-cream bg-grain relative overflow-hidden"
    >
      {/* Svg dot grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#9B4F5A_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      <div className="max-w-[900px] mx-auto px-6 relative z-10">
        
        {/* Header styling */}
        <div className="text-center mb-10" id="style-finder-header">
          <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] bg-[#F9EEF0] px-4 py-1.5 rounded-full border border-rose-border/40 uppercase inline-block mb-3">
            ✦ NOT SURE WHAT TO BOOK?
          </span>
          <h2 className="playfair italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            Find your perfect set. 💅
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-3 max-w-xl mx-auto leading-relaxed">
            Answer 3 quick questions and Aicha will know exactly what to create for you.
          </p>
        </div>

        {/* Outer Quiz Card layout */}
        <div 
          className="bg-white rounded-[32px] shadow-xl shadow-rose-900/5 border border-rose-border/20 p-8 md:p-12"
          id="style-finder-card"
        >
          {step !== 'result' && (
            <div className="mb-8 flex flex-col items-center">
              {/* Dot Indicators */}
              <div className="flex items-center gap-2.5 mb-2" id="style-finder-indicators">
                {[1, 2, 3].map((stepNum) => {
                  const isActive = step === stepNum;
                  const isCompleted = (step as number) > stepNum;

                  return (
                    <motion.div
                      layout
                      key={stepNum}
                      className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                        isActive 
                          ? "w-3.5 h-3.5 bg-[#C9848D] ring-2 ring-[#C9848D]/30" 
                          : isCompleted 
                            ? "w-3 h-3 bg-[#9B4F5A]" 
                            : "w-3 h-3 bg-[#EDD9DC]"
                      }`}
                    >
                      {isCompleted && (
                        <span className="text-[8px] text-white font-bold font-sans">✓</span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
              <span className="font-sans text-xs text-muted-text font-medium tracking-wide">
                Step {step} of 3
              </span>
            </div>
          )}

          {/* Core AnimatePresence Container */}
          <div className="min-h-[340px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {step !== 'result' ? (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="playfair text-2xl md:text-[28px] text-center text-charcoal font-semibold mb-6">
                    {questions[step as 1 | 2 | 3].text}
                  </h3>

                  {/* 2x2 desktop, 1col mobile answers grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {questions[step as 1 | 2 | 3].options.map((opt) => {
                      const selectedVal = 
                        step === 1 ? answers.length : 
                        step === 2 ? answers.vibe : 
                        answers.occasion;
                      const isSelected = selectedVal === opt.val;

                      return (
                        <div
                          key={opt.val}
                          onClick={() => selectOption(opt.val)}
                          className={`relative rounded-2xl p-5 border-2 transition-all duration-200 cursor-pointer text-center group flex flex-col items-center justify-center min-h-[110px] select-none ${
                            isSelected
                              ? "bg-[#F9EEF0] border-[#9B4F5A]"
                              : "bg-white border-[#EDD9DC] hover:border-[#C9848D] hover:bg-[#FFF5F6] hover:translate-y-[-2px]"
                          }`}
                        >
                          <span className="text-3xl mb-1.5 transform group-hover:scale-110 transition-transform">{opt.emoji}</span>
                          <span className={`font-sans text-sm font-semibold block transition-colors ${
                            isSelected ? "text-[#9B4F5A]" : "text-charcoal"
                          }`}>
                            {opt.label}
                          </span>
                          <span className="font-sans text-[11px] text-muted-text/80 mt-1 max-w-[200px]">
                            {opt.subtext}
                          </span>

                          {/* Selected circle check mark badge */}
                          {isSelected && (
                            <div className="absolute top-2.5 right-2.5 bg-[#9B4F5A] rounded-full w-5 h-5 flex items-center justify-center text-white border border-white">
                              <span className="text-[10px] font-sans">✓</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center space-y-6 flex flex-col items-center"
                >
                  <div className="space-y-2">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-[#9B4F5A] bg-[#F9EEF0] px-3.5 py-1 rounded-full uppercase inline-block">
                      ✦ YOUR PERFECT MATCH
                    </span>
                    <h3 className="playfair italic text-3xl md:text-4xl font-semibold text-charcoal">
                      We think you'll love this.
                    </h3>
                    <p className="font-sans text-sm text-muted-text leading-relaxed">
                      Based on your answers, here's what Aicha recommends:
                    </p>
                  </div>

                  {/* Recommendation card */}
                  {recommendation && (
                    <div className="bg-white rounded-2xl border-2 border-[#EDD9DC] p-6 md:p-8 max-w-[520px] w-full text-left relative shadow-sm hover:shadow-md transition-shadow">
                      {/* Badge in top right corner */}
                      <span className="absolute top-4 right-4 text-[9px] tracking-widest font-extrabold uppercase bg-[#9B4F5A] text-white px-2.5 py-1 rounded-md">
                        {recommendation.badge}
                      </span>

                      {/* Content details */}
                      <h4 className="playfair text-2xl md:text-[26px] font-bold text-charcoal pr-20 mb-1 leading-tight">
                        {recommendation.serviceName}
                      </h4>

                      <div className="flex items-center space-x-3 mb-4 mt-2">
                        <span className="font-sans text-[17px] font-bold text-[#9B4F5A]">
                          {recommendation.price}
                        </span>
                        <span className="text-muted-text text-sm">•</span>
                        <span className="inline-flex items-center font-sans text-xs text-muted-text bg-[#FFFAF8] border border-rose-border/40 px-2 py-0.5 rounded-full">
                          ⏱ {recommendation.duration}
                        </span>
                      </div>

                      <hr className="border-t border-[#EDD9DC] mb-4" />

                      <p className="font-sans text-sm text-muted-text/90 leading-relaxed mb-6">
                        {recommendation.description}
                      </p>

                      {/* Tip box */}
                      <div className="bg-[#FFF5F6] border border-rose-border/20 rounded-xl p-4">
                        <span className="font-sans text-xs font-bold text-deep-rose uppercase block mb-1">
                          💡 Aicha's tip:
                        </span>
                        <p className="font-sans text-[13px] text-muted-text/80 leading-relaxed">
                          {recommendation.tip}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Controls panel */}
            <div className="mt-8 border-t border-rose-border/20 pt-6 flex flex-col items-center gap-4">
              {step !== 'result' ? (
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    {step > 1 && (
                      <button
                        onClick={handleBack}
                        className="font-sans text-xs text-muted-text hover:text-[#9B4F5A] transition-colors focus:outline-none"
                      >
                        &larr; Back
                      </button>
                    )}
                  </div>
                  <button
                    onClick={handleContinue}
                    disabled={!isCurrentStepSelected()}
                    className={`w-full sm:w-auto font-sans text-xs font-bold tracking-wider uppercase py-4 px-10 rounded-full shadow-md transition-all duration-300 ${
                      isCurrentStepSelected()
                        ? "bg-deep-rose hover:bg-deep-rose/95 text-white cursor-pointer active:scale-95"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Continue &rarr;
                  </button>
                </div>
              ) : (
                <div className="w-full space-y-3.5 max-w-[520px] text-center">
                  <button
                    onClick={() => recommendation && onBookService(recommendation.serviceName)}
                    className="w-full bg-deep-rose hover:bg-deep-rose/95 text-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-8 rounded-full shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Let's create something beautiful &rarr;
                  </button>
                  <button
                    onClick={handleReset}
                    className="inline-block font-sans text-xs text-muted-text hover:text-deep-rose transition-colors"
                  >
                    &larr; Start over
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
