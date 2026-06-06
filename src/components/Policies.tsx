import { motion } from "motion/react";
import { Sparkles, Calendar, AlertTriangle, ShieldCheck } from "lucide-react";

export default function Policies() {
  const rules = [
    {
      icon: "🚫",
      title: "No Extra Guests",
      desc: "The studio is a private, one-client space. Please attend solo so that Aicha can focus entirely on creating your perfect set.",
    },
    {
      icon: "🚫",
      title: "No Sets from Other Salons",
      desc: "Work-overs require a full soak-off removal, which must be booked separately to ensure your natural nail health is protected.",
    },
    {
      icon: "⏰",
      title: "Lateness Policy",
      desc: "Lateness of more than 15 minutes will unfortunately result in your booking being cancelled and your spot released.",
    },
    {
      icon: "🔄",
      title: "Rescheduling Terms",
      desc: "You can reschedule up to 24 hours before your appointment and your deposit carries over. Late adjustments forfeit deposits.",
    },
    {
      icon: "❌",
      title: "No-Shows Action",
      desc: "No-shows will have their booking canceled and will not be authorized to book future slots in Aicha's studio.",
    },
  ];

  return (
    <section
      id="policies"
      className="py-24 bg-blush bg-grain relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="policies-header">
          <span className="font-sans text-xs font-bold tracking-widest text-deep-rose uppercase inline-block mb-3">
            ✦ BOOKING POLICIES
          </span>
          <h2 className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            A little kindness goes both ways.
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            These policies exist so every client gets the best experience possible — including you.
          </p>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="policies-grid">
          {/* Left: Studio Rules List of Cards (7/12) */}
          <div className="lg:col-span-7 flex flex-col gap-6" id="policies-rules-list">
            <h3 className="font-serif italic text-xl sm:text-2xl text-charcoal font-medium text-left mb-2 flex items-center gap-2">
              <span>🌸</span> Studio Guidelines
            </h3>

            {rules.map((rule, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ transform: "translateY(-2px)" }}
                id={`policy-item-${idx}`}
                className="bg-card-bg p-5 sm:p-6 rounded-[22px] border border-rose-border/40 shadow-sm flex items-start gap-4 text-left transition-all hover:bg-warm-white/40"
              >
                {/* Numeric/Emoji Counter Circle */}
                <div className="w-11 h-11 bg-blush rounded-xl flex items-center justify-center font-bold text-lg text-deep-rose shrink-0 select-none shadow-inner">
                  {rule.icon}
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-base sm:text-lg font-bold text-charcoal">
                    {rule.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-muted-text leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Deposit Policy High-Visibility Card (5/12) */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="policies-deposit-wrapper">
            <h3 className="font-serif italic text-xl sm:text-2xl text-charcoal font-medium text-left mb-4 lg:mb-2 opacity-0 lg:opacity-100 select-none">
              ✦ Highlight
            </h3>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 70, damping: 14 }}
              id="policy-deposit-card"
              className="bg-deep-rose text-warm-white p-8 sm:p-10 rounded-[32px] polaroid-shadow border border-[#853C46] flex flex-col justify-between text-left relative overflow-hidden h-full min-h-[360px] group"
            >
              {/* Giant background graphics for texture */}
              <div className="absolute right-[-40px] bottom-[-40px] w-60 h-60 rounded-full bg-white/[0.04] pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute left-[-20px] top-[-20px] w-32 h-32 rounded-full bg-white/[0.03] pointer-events-none" />

              <div>
                {/* Alert graphical token */}
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl mb-8 border border-white/20">
                  ⚠️
                </div>

                {/* Main Label */}
                <span className="font-sans text-[11px] font-bold tracking-widest text-[#FFFAF8] uppercase block mb-3">
                  CRITICAL BOOKING CONDITION
                </span>

                {/* Catchy headline */}
                <h3 className="font-serif italic text-2xl sm:text-3xl font-semibold leading-tight text-white mb-6">
                  NO DEPOSIT =
                  <br />
                  NO APPOINTMENT
                </h3>

                {/* Explanatory description */}
                <div className="space-y-4 text-xs sm:text-sm text-pink-50 leading-relaxed">
                  <p className="font-semibold text-pink-100">
                    Your appointment is not confirmed without a deposit.
                  </p>
                  <p>
                    Because Aicha operates a private, cozy home studio, she reserves time blocks exclusively for you. If she hasn't received a response or deposit within a few hours, your spot will be automatically released.
                  </p>
                  <p className="italic text-pink-200">
                    * She cannot hold time slots without one under any circumstance.
                  </p>
                </div>
              </div>

              {/* Verified seal banner */}
              <div className="mt-12 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-pink-200">
                <span className="font-bold flex items-center">
                  <ShieldCheck size={14} className="mr-1 text-light-rose" /> DEPOSIT SECURED
                </span>
                <span className="italic font-medium">Aicha Studio Protocol</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
