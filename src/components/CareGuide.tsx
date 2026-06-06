import { motion } from "motion/react";

export default function CareGuide() {
  const guideSteps = [
    {
      num: "01",
      title: "First 24 Hours",
      points: [
        "Avoid soaking in water & taking long hot baths",
        "Keep away from sudden high heat and steam",
        "Don't touch or apply pressure while structural coats fully cure",
      ],
    },
    {
      num: "02",
      title: "Daily Habits",
      points: [
        "Wear gloves when using cleaning products & doing dishes",
        "Moisturise hands and cuticles daily with premium oil",
        "Use your fingertips, not nail tips, as tools for tasks",
        "Gently push back cuticles using a soft towel after showering",
      ],
    },
    {
      num: "03",
      title: "Products",
      points: [
        "Apply nourishing cuticle oil every night before bed",
        "Use non-acetone based removers if cleansing at home",
        "Strictly avoid acetone near your gels or extensions",
        "A clear protective top coat weekly extends your set's shine",
      ],
    },
    {
      num: "04",
      title: "Something Went Wrong?",
      points: [
        "Contact Aicha within 48 hours for small adjustments",
        "Never pull or force a lifted nail as it damages nail beds",
        "Do not file or reshape the sides yourself between visits",
        "If there's redness, pain, or irritation, contact Aicha immediately",
      ],
    },
    {
      num: "05",
      title: "Next Appointment",
      points: [
        "Schedule infills every 2 to 3 weeks for maximum stability",
        "Letting sets go longer than 4 weeks risks heavy lifting",
        "Book your next session before leaving to secure your slot",
      ],
    },
    {
      num: "06",
      title: "Natural Nail Health",
      points: [
        "Consider brief structural breaks between sets occasionally",
        "Supplement with biotin-rich foods or premium supplements",
        "Stay hydrated to maintain hydrated, flexible nail matrices",
        "Always mention weak or splitting nails before we begin a set",
      ],
    },
  ];

  return (
    <section
      id="care-guide"
      className="py-24 bg-cream bg-grain relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="care-header">
          <span className="font-sans text-xs font-bold tracking-widest text-deep-rose uppercase inline-block mb-3">
            ✦ AFTERCARE ADVICE
          </span>
          <h2 className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            Keep your nails looking gorgeous
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            A little aftercare goes a long way. Follow these tips and your set will stay fresh, strong, and beautiful for weeks.
          </p>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* 6 cards in a 3x2 grid */}
        <div
          id="care-guide-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {guideSteps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, borderColor: "#C9848D" }}
              id={`care-card-${step.num}`}
              className="bg-card-bg rounded-[24px] border border-rose-border/40 p-8 shadow-sm flex flex-col justify-start items-start text-left relative overflow-hidden group transition-all duration-300"
            >
              {/* Backing Giant Number element representing numerical design aesthetics */}
              <div className="absolute top-4 right-6 font-serif italic text-6xl font-bold bg-gradient-to-br from-blush/30 from-10% to-transparent bg-clip-text text-transparent group-hover:text-blush/60 transition-colors pointer-events-none select-none">
                {step.num}
              </div>

              {/* Step number token */}
              <span className="font-serif text-sm font-semibold text-deep-rose italic mb-2 tracking-wide block">
                Guideline #{step.num}
              </span>

              {/* Title heading */}
              <h3 className="font-serif text-xl font-bold text-charcoal mb-4">
                {step.title}
              </h3>

              {/* Styled Bullets */}
              <ul className="space-y-3 w-full" id={`care-list-${step.num}`}>
                {step.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start text-xs sm:text-sm text-muted-text leading-relaxed"
                  >
                    <span className="text-deep-rose mr-2 font-bold select-none shrink-0">
                      ✦
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
