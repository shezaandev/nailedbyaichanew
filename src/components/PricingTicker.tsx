export default function PricingTicker() {
  const tickerText = "✦ Acrylic Full Set from A$60 · Gel x Infills from A$70 · BIAB from A$55 · Gel X Set from A$80 · Boujee Designs from A$100 · Acrylic Infill from A$55 · BIAB Infill from A$45 · Rebalance from A$60 · Soak Off A$20 ";

  return (
    <div 
      className="w-full bg-deep-rose text-white py-3.5 overflow-hidden whitespace-nowrap relative select-none"
      id="pricing-ticker"
    >
      <style>{`
        @keyframes ticker-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.3333%, 0, 0);
          }
        }
        .ticker-animate {
          display: inline-block;
          white-space: nowrap;
          animation: ticker-marquee 35s linear infinite;
        }
        .ticker-animate:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="ticker-animate font-sans text-xs sm:text-[13px] font-medium tracking-wider uppercase">
        {/* Repeat three times for seamless loop */}
        <span>{tickerText}</span>
        <span>{tickerText}</span>
        <span>{tickerText}</span>
      </div>
    </div>
  );
}
