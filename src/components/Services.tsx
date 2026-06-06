import { useState } from "react";
import { services, addOns, Service } from "../data/services";
import { Search, Clock, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServicesProps {
  onBookServiceSelect: (serviceId: string) => void;
}

export default function Services({ onBookServiceSelect }: ServicesProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filterTabs = [
    "All",
    "Sets & Extensions",
    "Infills & Maintenance",
    "Builder Gel",
    "Design Sets",
  ];

  // Filters the list of services by active tag and search string (case-insensitive)
  const filteredServices = services.filter((service) => {
    const matchesTag =
      selectedTag === "All" || service.tags.includes(selectedTag);
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <section
      id="services"
      className="py-24 bg-blush bg-grain relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-header">
          <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] uppercase inline-block mb-3">
            ✦ SERVICES & PRICING
          </span>
          <h2 className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            Beautiful nails, prices you'll actually love
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            Every set gets Aicha's full attention — no rushing, no shortcuts. Just clean, precise, gorgeous nails done right.
          </p>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* Filter Controls & Search Box */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12" id="services-filters">
          {/* Scrollable Filter Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-3 md:pb-0 w-full md:w-auto scrollbar-none justify-start md:justify-center">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTag(tab)}
                id={`filter-tab-${tab.replace(/\s+/g, '-').toLowerCase()}`}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-300 ${
                  selectedTag === tab
                    ? "bg-deep-rose text-warm-white shadow-md scale-105"
                    : "bg-white hover:bg-[#F9EEF0] border border-rose-border/40 text-[#7A6060] hover:text-[#9B4F5A]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-80" id="services-search-wrapper">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-text/70">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search services (e.g. Acrylic, BIAB, Gel X)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="services-search-input"
              className="w-full pl-10 pr-4 py-3 bg-white border border-rose-border rounded-full text-sm font-sans placeholder-muted-text/50 focus:outline-none focus:ring-2 focus:ring-dusty-rose/40 focus:border-dusty-rose transition-all text-charcoal shadow-inner"
            />
          </div>
        </div>

        {/* Services Grid (Masonry columns logic) */}
        <div id="services-grid-container">
          <AnimatePresence mode="popLayout">
            {filteredServices.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                id="services-grid"
              >
                {filteredServices.map((service, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.03 }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    key={service.id}
                    id={`service-card-${service.id}`}
                    className="bg-card-bg rounded-[24px] border border-rose-border/50 p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative"
                  >
                    {/* Top gradient highlight lines */}
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-dusty-rose/10 via-deep-rose/30 to-dusty-rose/10" />

                    <div>
                      {/* Name / Badges Row */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal group-hover:text-deep-rose transition-colors duration-200">
                          {service.name}
                        </h3>
                        {/* Tags / Badges */}
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] tracking-widest font-bold uppercase bg-[#F9EEF0] text-deep-rose px-2.5 py-1 rounded-full border border-rose-border/50">
                            {service.badge}
                          </span>
                        </div>
                      </div>

                      {/* Price, Weight and Category Tag */}
                      <div className="flex items-baseline space-x-4 mb-4">
                        <span className="font-serif italic text-2xl font-semibold text-deep-rose">
                          from A${service.price}
                        </span>
                        <span className="inline-flex items-center text-xs text-muted-text font-medium bg-[#FFFAF8] border border-rose-border/30 px-2.5 py-1 rounded-full">
                          <Clock size={12} className="mr-1 text-dusty-rose" />
                          ⏱ {service.duration}
                        </span>
                        <span className="text-[10px] font-bold text-[#7A6060]/75 tracking-wider uppercase">
                          • {service.category}
                        </span>
                      </div>

                      {/* Short description */}
                      <p className="font-sans text-sm text-muted-text leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Standard structural inserts checklist */}
                      <div className="space-y-2 mb-8">
                        {service.includes.map((incl, i) => (
                          <div
                            key={i}
                            className="flex items-center text-xs text-muted-text"
                          >
                            <span className="w-4 h-4 bg-blush text-deep-rose rounded-full flex items-center justify-center mr-2 font-bold shrink-0">
                              ✓
                            </span>
                            <span>{incl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Book This Direct Prompt Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onBookServiceSelect(service.id)}
                      id={`book-service-${service.id}`}
                      className="w-full mt-auto py-3.5 px-6 rounded-full bg-warm-white hover:bg-deep-rose border-2 border-rose-border hover:border-deep-rose text-deep-rose hover:text-warm-white font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-1"
                    >
                      <span>BOOK THIS →</span>
                    </motion.button>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl p-12 border border-rose-border/50 text-center max-w-md mx-auto"
                id="services-empty-state"
              >
                <span className="text-4xl">💅</span>
                <h4 className="font-serif italic text-lg text-charcoal mt-4 mb-2">
                  No matching sets found
                </h4>
                <p className="font-sans text-xs text-muted-text">
                  Try typing something else, or click one of the filter tags above to explore sets!
                </p>
                <button
                  onClick={() => {
                    setSelectedTag("All");
                    setSearchQuery("");
                  }}
                  id="reset-filter-button"
                  className="mt-6 bg-blush text-deep-rose font-sans text-xs font-bold tracking-wider uppercase py-2.5 px-5 rounded-full"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Add-Ons Subsection (Designed elegantly with inline scrolls) */}
        <div className="mt-20 border-t border-rose-border/60 pt-16" id="add-ons-section">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="text-left">
              <span className="font-sans text-xs font-bold tracking-widest text-[#9B4F5A] uppercase inline-flex items-center gap-1">
                <Sparkles size={12} className="text-dusty-rose" /> CHOOSE YOUR ACCENTS
              </span>
              <h3 className="font-serif italic text-2xl sm:text-3xl text-charcoal mt-1">
                Complementary and Premium Add-Ons
              </h3>
            </div>
            <span className="text-xs bg-white text-dusty-rose border border-rose-border px-3 py-1 rounded-full font-medium hidden sm:inline-block">
              ⏱ Swipe horizontally
            </span>
          </div>

          <div
            id="addons-scroll"
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          >
            {addOns.map((add) => (
              <div
                key={add.id}
                id={`addon-card-${add.id}`}
                className="bg-card-bg p-6 rounded-[22px] border border-rose-border/40 shadow-sm min-w-[280px] sm:min-w-[340px] max-w-[360px] flex-col justify-between items-start text-left shrink-0 snap-start transition-all hover:border-dusty-rose/60"
              >
                <div className="w-full flex items-start justify-between gap-2 mb-3">
                  <h4 className="font-serif text-lg font-bold text-charcoal">
                    {add.name}
                  </h4>
                  <span className="font-serif italic text-lg text-deep-rose font-semibold shrink-0">
                    {add.price === 0 ? "FREE" : `A$${add.price}`}
                  </span>
                </div>
                <div className="flex items-center text-[10px] text-muted-text bg-blush/60 border border-rose-border/20 px-2 py-0.5 rounded-full w-max mb-3">
                  ⏱ {add.duration} duration
                </div>
                <p className="font-sans text-xs text-muted-text leading-relaxed">
                  {add.description}
                </p>
              </div>
            ))}
          </div>

          {/* Prompt banner to inform user where they are selected */}
          <p className="text-center font-sans text-xs text-muted-text/80 mt-6 italic">
            * Selected services and their matching add-ons can be previewed during the booking sequence.
          </p>
        </div>
      </div>
    </section>
  );
}
