import { motion } from "motion/react";
import { Instagram, Star } from "lucide-react";

export default function Gallery() {
  const openInstagram = () => {
    const appUrl = 'instagram://user?username=nailedbyaicha_';
    const webUrl = 'https://www.instagram.com/nailedbyaicha_';
    const start = Date.now();
    window.location.href = appUrl;
    setTimeout(() => {
      if (Date.now() - start < 2000) {
        window.open(webUrl, '_blank');
      }
    }, 1500);
  };

  // We can construct diverse height classes for true masonry appearance!
  const photos = [
    {
      id: "set-1",
      height: "h-64 sm:h-80",
      img: "/images/gallery-set-1.jpg",
      title: "French Ombre Acrylics",
      desc: "Delicate baby boomer fading",
      size: "Almond • Medium",
    },
    {
      id: "set-2",
      height: "h-80 sm:h-96",
      img: "/images/gallery-set-2.jpg",
      title: "Boujee Pink Marble Chrome",
      desc: "3D gel flower accents & pearl drops",
      size: "Stiletto • Long",
    },
    {
      id: "set-3",
      height: "h-72 sm:h-84",
      img: "/images/gallery-set-3.jpg",
      title: "Classic Clean BIAB",
      desc: "Strength overlay with glazed donut shimmer",
      size: "Oval • Short",
    },
    {
      id: "set-4",
      height: "h-80 sm:h-96",
      img: "/images/gallery-set-4.jpg",
      title: "Glitter Fade Gel-X",
      desc: "Champagne flakes with clear apex",
      size: "Square • Medium",
    },
    {
      id: "set-5",
      height: "h-64 sm:h-80",
      img: "/images/gallery-set-5.jpg",
      title: "Pastel Swirls Design",
      desc: "Bespoke hand-crafted curves",
      size: "Coffin • Medium",
    },
    {
      id: "set-6",
      height: "h-72 sm:h-92",
      img: "/images/gallery-set-6.jpg",
      title: "3D Metallic Statement",
      desc: "Futuristic gold liquid waves",
      size: "Square • Long",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-24 bg-cream bg-grain relative overflow-hidden"
    >
      {/* Decorative vector dividers */}
      <div className="absolute top-0 left-0 right-0 h-10 overflow-hidden pointer-events-none opacity-40 select-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 text-rose-border fill-current"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Gallery Header info */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="gallery-header">
          <span className="font-sans text-xs font-bold tracking-widest text-deep-rose uppercase inline-block mb-3">
            ✦ FRESH FROM THE STUDIO
          </span>
          <h2 className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
            Nails worth saving, sharing, and obsessing over.
          </h2>
          <p className="font-sans text-sm sm:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            Every photo is a real client, a real set, done right here at the studio. Tap any image to visit Aicha's Instagram feed.
          </p>
          <div className="w-16 h-[2px] bg-dusty-rose/60 mx-auto mt-6" />
        </div>

        {/* Pinterest style Responsive Masonry layout (3 columns desktop, 2 mobile) */}
        {/* Replace placeholder images with real Cloudinary/Firebase URLs in your live config */}
        <div
          id="gallery-masonry"
          className="columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance] box-border mx-auto"
        >
          {photos.map((photo) => (
            <motion.button
              key={photo.id}
              onClick={(e) => {
                e.preventDefault();
                openInstagram();
              }}
              id={`gallery-item-${photo.id}`}
              className="w-full break-inside-avoid block relative rounded-[24px] overflow-hidden group border-4 border-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer text-left focus:outline-none"
              whileHover={{ y: -6, scale: 1.015 }}
            >
              {/* Actual nail sets image with transition effect */}
              <div
                className={`w-full ${photo.height} relative transition-transform duration-500 group-hover:scale-105 overflow-hidden`}
              >
                <img
                  src={photo.img}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Hover Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20 pointer-events-none"
                style={{ backgroundColor: "rgba(201, 132, 141, 0.45)" }}
              >
                <div className="transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Instagram size={32} className="text-white stroke-[2]" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Call to action button beneath the gallery list */}
        <div className="text-center mt-12" id="gallery-cta">
          <motion.button
            onClick={openInstagram}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="gallery-instagram-cta-btn"
            className="inline-flex items-center space-x-2.5 bg-transparent border-2 border-deep-rose hover:bg-deep-rose text-deep-rose hover:text-warm-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-8 rounded-full transition-all duration-300 shadow-sm cursor-pointer"
          >
            <Instagram size={16} />
            <span>SEE MORE ON INSTAGRAM @nailedbyaicha_ →</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
