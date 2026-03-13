import { motion } from 'framer-motion';
import { Zap, Circle, Link } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const testimonials = [
  {
    icon: <Zap className="w-4 h-4" />,
    company: 'Boltshift',
    quote: '"Our outbound motion was always strong under the hood, but we struggled to scale it efficiently. Now with Yuna, the workflow feels sharp, autonomous, and incredibly intuitive—it\'s made our sales process so much smoother."',
    author: { name: 'Julian Singh', role: 'COO Boltshift' }
  },
  {
    icon: <Circle className="w-4 h-4" />,
    company: 'Warpspeed',
    quote: '"We knew our tech was solid, but our reach didn\'t reflect that. After deploying Yuna, everything just clicked—meetings got easier to book, and prospects finally \'got\' the value proposition instantly."',
    author: { name: 'Aisha Clark', role: 'CEO Warpspeed' }
  },
  {
    icon: <Link className="w-4 h-4" />,
    company: 'Ephemeral',
    quote: '"We came in with a manual process and left with a system that feels completely aligned with our mission. Yuna really understood our needs and turned that into something emotionally resonant for our customers."',
    author: { name: 'Linh Tran', role: 'VP of Product Ephemeral' }
  },
];

const stats = [
  { value: '60%', label: 'Training time reduction' },
  { value: '$2.3M', label: 'Annual efficiency savings' },
  { value: '500x', label: 'Pipeline growth post-launch' },
  { value: '95%', label: 'Lead-to-Deal accuracy' },
  { value: '4.6x', label: 'Conversation frequency' },
  { value: '0.8 sec', label: 'Avg response time' },
];

export default function Customers() {
  return (
    <section className="border-b border-dashed border-white/10">
      {/* Section header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="p-10 lg:p-20 border-b border-dashed border-white/10"
      >
        <motion.div variants={reveal} className="text-neon text-[11px] font-bold tracking-[0.3em] uppercase mb-6">03. CUSTOMERS</motion.div>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
          <motion.h2 variants={reveal} className="text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Loved by modern<br />sales teams.
          </motion.h2>
          <motion.div variants={reveal} className="flex flex-col gap-4 items-start lg:items-end">
            <p className="text-white/50 text-sm max-w-xs">See how high-growth companies are scaling with Volt.</p>
            <div className="flex items-center gap-6">
              <button className="px-6 py-4 bg-white text-black text-xs font-bold tracking-widest hover:bg-neon transition-colors">Read stories</button>
              <button className="text-xs font-medium tracking-widest text-white/60 hover:text-neon flex items-center gap-2 transition-colors">View customers →</button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonial columns */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        className="grid grid-cols-1 lg:grid-cols-3 border-b border-dashed border-white/10"
      >
        {testimonials.map((t, i) => (
          <motion.div variants={reveal} key={i} className={`p-8 lg:p-10 flex flex-col ${i < 2 ? 'border-b lg:border-b-0 lg:border-r border-dashed border-white/10' : ''}`}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-white/40">
                {t.icon}
              </div>
              <span className="text-white text-sm font-medium">{t.company}</span>
            </div>
            <div className="text-4xl text-white/10 font-serif mb-3 leading-none">"</div>
            <p className="text-white/60 text-sm leading-relaxed flex-1 mb-8">{t.quote}</p>
            <button className="text-xs text-white/40 hover:text-white flex items-center gap-1.5 tracking-widest transition-colors mt-auto">
              Read case study <ArrowUpRight className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="grid grid-cols-2 lg:grid-cols-6 border-b border-dashed border-white/10"
      >
        {stats.map((s, i) => (
          <motion.div variants={reveal} key={i} className={`p-6 lg:p-8 ${i < 5 ? 'border-b lg:border-b-0 lg:border-r border-dashed border-white/10' : ''}`}>
            <div className="text-2xl lg:text-3xl font-light text-white mb-1 tracking-tight">{s.value}</div>
            <div className="text-white/30 text-[10px] tracking-widest uppercase">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Author avatars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-dashed border-white/10">
        {testimonials.map((t, i) => (
          <div key={i} className={`flex items-center gap-3 p-6 lg:p-8 ${i < 2 ? 'border-b lg:border-b-0 lg:border-r border-dashed border-white/10' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden shrink-0">
              <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 rounded-full" />
            </div>
            <div>
              <div className="text-white text-xs font-medium">{t.author.name}</div>
              <div className="text-white/40 text-[10px]">{t.author.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
