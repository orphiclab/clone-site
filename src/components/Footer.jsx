import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neon text-black overflow-hidden">
      {/* Main contact section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative p-8 lg:p-16 border-b border-black/10"
      >
        <div className="flex justify-between items-start">
          <h2 className="text-[clamp(3rem,10vw,10rem)] font-bold tracking-[-0.03em] leading-none break-all max-w-[85%]">
            HELLO@YUNA.AI
          </h2>
          <motion.div
            whileHover={{ x: 8, y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="cursor-pointer mt-2"
          >
            <ArrowUpRight className="w-12 h-12 lg:w-20 lg:h-20" strokeWidth={1.5} />
          </motion.div>
        </div>
      </motion.div>

      {/* Footer links */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 p-8 lg:p-16">
        {/* Contact */}
        <div className="col-span-2 lg:col-span-1 mb-8 lg:mb-0">
          <p className="font-semibold text-sm mb-3">+1 (415) 872-3094</p>
          <p className="text-sm text-black/60 leading-relaxed">
            425 Innovation Drive Suite 210<br />
            San Francisco, CA 94107
          </p>
        </div>

        {/* Product */}
        <div>
          <div className="text-black/50 text-[11px] font-medium tracking-widest uppercase mb-4">Product</div>
          <ul className="space-y-3">
            {['Work', 'About Us'].map(link => (
              <li key={link}><a href="#" className="text-sm font-medium hover:underline">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <div className="text-black/50 text-[11px] font-medium tracking-widest uppercase mb-4">Legal</div>
          <ul className="space-y-3">
            {['Terms of Service', 'Privacy Policy'].map(link => (
              <li key={link}><a href="#" className="text-sm font-medium hover:underline">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <div className="text-black/50 text-[11px] font-medium tracking-widest uppercase mb-4">Connect</div>
          <ul className="space-y-3">
            {['X (Twitter)', 'Dribbble'].map(link => (
              <li key={link}><a href="#" className="text-sm font-medium hover:underline">{link}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
