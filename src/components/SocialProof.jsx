import { motion } from 'framer-motion';

const brands = ['ORBITAL', 'INTER ACT', 'Starlight', 'QUAN.AI', 'VERTEX', 'BOLTSHIFT', 'WARPSPEED', 'EPHEMERAL'];

// Bouncing mouse scroll indicator
function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2">
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center pt-1.5"
      >
        <div className="w-1 h-1.5 bg-white/60 rounded-full" />
      </motion.div>
      <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-white/30" />
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="border-b border-dashed border-white/10 relative overflow-hidden">
      {/* Scroll indicator */}
      <ScrollIndicator />

      {/* Marquee */}
      <div className="flex overflow-hidden items-center h-[72px]">
        <div className="flex-shrink-0 px-6 flex items-center gap-2 border-r border-dashed border-white/10 h-full min-w-[130px]">
          <span className="text-[10px] text-neon tracking-[0.2em] font-medium uppercase leading-tight">TRUSTED<br/>TEAMS</span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-24 items-center select-none">
            {[...brands, ...brands, ...brands].map((brand, i) => (
              <span key={i} className="text-white/30 text-lg font-semibold tracking-widest italic shrink-0">{brand}</span>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brandblack to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brandblack to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
}
