import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 border-b border-dashed border-white/10"
      style={{ background: 'rgba(5, 6, 8, 0.92)', backdropFilter: 'blur(20px)' }}
    >
      <div className="flex items-stretch h-[68px]">
        {/* Left Nav */}
        <nav className="flex items-stretch flex-1">
          {['PLATFORM', 'SOLUTIONS', 'PRICING'].map((item, i) => (
            <a
              key={item}
              href="#"
              className="flex items-center px-7 text-[11px] font-medium tracking-[0.14em] text-white/60 hover:text-white transition-colors border-r border-dashed border-white/10"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Center: YUNA logo */}
        <div className="flex items-center justify-center px-10 border-l border-r border-dashed border-white/10 shrink-0">
          {/* Use a bold serif/display font to approximate the original pill logo text */}
          <span
            className="text-white font-bold tracking-[0.08em] text-2xl"
            style={{
              fontFamily: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif',
              letterSpacing: '0.06em'
            }}
          >
            YUNA
          </span>
        </div>

        {/* Right Nav */}
        <nav className="flex items-stretch flex-1 justify-end">
          {[{ label: 'DOCS' }, { label: 'ENTERPRISE' }].map(({ label }) => (
            <a
              key={label}
              href="#"
              className="flex items-center px-7 text-[11px] font-medium tracking-[0.14em] text-white/60 hover:text-white transition-colors border-l border-dashed border-white/10"
            >
              {label}
            </a>
          ))}
          <a
            href="#"
            className="flex items-center gap-2 px-7 text-[11px] font-semibold tracking-[0.14em] text-white hover:text-neon transition-colors border-l border-dashed border-white/10"
          >
            LOGIN <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
