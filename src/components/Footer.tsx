import { Instagram, MapPin, Clock, MessageCircle, Heart } from "lucide-react";

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer id="footer" className="bg-blush border-t border-rose-border/60 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left Column: Brand Column (5/12) */}
          <div className="md:col-span-5 space-y-4" id="footer-brand-col">
            <div
              className="flex items-baseline space-x-1 cursor-pointer"
              onClick={() => scrollToSection("home")}
              id="footer-logo"
            >
              <span className="font-serif italic font-semibold text-3xl text-deep-rose tracking-tight">
                Nailed
              </span>
              <span className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal">
                by Aicha
              </span>
            </div>
            
            <p className="font-sans text-sm text-muted-text max-w-sm leading-relaxed">
              Crafted with love, one individual set at a time. A private home boutique studio built on the belief that beauty deserves focused precision.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs text-deep-rose font-medium">
              <span>🌸</span>
              <span>Canley Heights, Sydney NSW</span>
            </div>
          </div>

          {/* Center Column: Quick Navigation Links (3/12) */}
          <div className="md:col-span-3 space-y-4" id="footer-navigation-col">
            <h4 className="font-serif italic font-semibold text-charcoal text-lg">
              Quick Links
            </h4>
            <div className="flex flex-col space-y-2.5">
              {[
                { name: "Home", id: "home" },
                { name: "Services & Pricing", id: "services" },
                { name: "Client Gallery", id: "gallery" },
                { name: "Booking Policies", id: "policies" },
                { name: "Aftercare Guide", id: "care-guide" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  id={`footer-link-${link.id}`}
                  className="font-sans text-sm text-muted-text hover:text-deep-rose transition-colors text-left"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={onBookClick}
                id="footer-link-book"
                className="font-sans text-sm text-deep-rose font-bold hover:underline transition-all text-left"
              >
                Let's create something beautiful &rarr;
              </button>
            </div>
          </div>

          {/* Right Column: Contact & Business Hours Summary (4/12) */}
          <div className="md:col-span-4 space-y-4" id="footer-contact-col">
            <h4 className="font-serif italic font-semibold text-charcoal text-lg">
              Studio Location & Hours
            </h4>
            
            <div className="space-y-3 font-sans text-sm text-muted-text">
              <div className="flex items-start">
                <MapPin size={16} className="text-deep-rose mr-2 pt-0.5 shrink-0" />
                <span>50 Earl Street, Canley Heights NSW 2166, Sydney Australia</span>
              </div>

              <div className="flex items-start">
                <Clock size={16} className="text-deep-rose mr-2 pt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-charcoal">Monday – Saturday: 9:00 AM – 5:30 PM</p>
                  <p className="text-xs text-muted-text/80">* Wednesdays close early until 3:00 PM</p>
                  <p className="text-xs text-red-700/80 font-bold">* Sunday: Closed entire day</p>
                </div>
              </div>

              <div className="pt-2 flex items-center space-x-4">
                <a
                  href="https://www.instagram.com/nailedbyaicha_"
                  target="_blank"
                  rel="noreferrer"
                  id="footer-link-instagram"
                  className="inline-flex items-center space-x-1.5 text-xs text-muted-text hover:text-deep-rose border border-rose-border bg-white/50 py-1.5 px-3.5 rounded-full shadow-sm"
                >
                  <Instagram size={14} />
                  <span>@nailedbyaicha_</span>
                </a>

                {/* TikTok handle */}
                <a
                  href="https://www.tiktok.com/@nailedbyaicha_"
                  target="_blank"
                  rel="noreferrer"
                  id="footer-link-tiktok"
                  className="inline-flex items-center space-x-1.5 text-xs text-muted-text hover:text-deep-rose border border-rose-border bg-white/50 py-1.5 px-3.5 rounded-full shadow-sm"
                >
                  {/* Music note unicode placeholder or custom circle */}
                  <span className="text-[10px] font-bold">🎵</span>
                  <span>@nailedbyaicha_</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower copyright row */}
        <div className="border-t border-rose-border/40 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-text/75 font-semibold">
          <p id="footer-copyright-text">
            © 2025 Nailed by Aicha · Dedicated Beauty Boutique
          </p>
          <div className="flex items-center gap-1.5 mt-2 sm:mt-0" id="footer-attribution">
            <span>Built by Gloss Web Studio with</span>
            <Heart size={10} className="text-deep-rose fill-current" />
            <span>and precision pinks.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
