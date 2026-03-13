import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Code2, ArrowRight } from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

// Animated terminal
function Terminal() {
  const [lines, setLines] = useState(0);
  const allLines = [
    '~ init_sequence.sh',
    '> Loading modules...',
    '> Connecting to API...',
    '> Agents deployed ✓',
  ];
  
  useEffect(() => {
    if (lines >= allLines.length) return;
    const t = setTimeout(() => setLines(l => l + 1), lines === 0 ? 500 : 800);
    return () => clearTimeout(t);
  }, [lines]);

  return (
    <div className="rounded-lg bg-[#0a0d11] border border-white/10 p-4 font-mono text-sm h-38">
      <div className="flex gap-1.5 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
      </div>
      {allLines.slice(0, lines).map((line, i) => (
        <div key={i} className={`${i === 0 ? 'text-white/70' : 'text-neon/80'} text-xs leading-relaxed flex items-center gap-1`}>
          {line}
          {i === lines - 1 && lines < allLines.length && (
            <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-1.5 h-3 bg-white/70 rounded-sm ml-0.5" />
          )}
        </div>
      ))}
    </div>
  );
}

// Neural routing visualization 
function NeuralRouting() {
  return (
    <div className="relative w-full h-38 flex items-center justify-center">
      <svg viewBox="0 0 300 160" className="w-full h-full">
        {/* Central node */}
        <motion.circle cx="80" cy="80" r="16" fill="none" stroke="#c6f91f" strokeWidth="1.5"
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ scale: [0.8, 1, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="80" cy="80" r="8" fill="#c6f91f" opacity="0.8" />
        
        {/* Connecting lines to outer nodes */}
        {[[200, 30, '⊞'], [240, 80, '□'], [200, 130, '◎']].map(([x, y, icon], i) => (
          <g key={i}>
            <motion.line x1="96" y1="80" x2={x} y2={y} stroke="#c6f91f" strokeWidth="0.8" opacity="0.3"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: i * 0.3, duration: 1 }}
            />
            <rect x={x - 10} y={y - 10} width="20" height="20" rx="3" fill="none" stroke="#c6f91f" strokeWidth="1" opacity="0.5" />
            {/* Animated dot along line */}
            <motion.circle r="2" fill="#c6f91f"
              animate={{ 
                cx: [96, x], cy: [80, y],
                opacity: [0, 1, 0]
              }}
              transition={{ delay: i * 0.5, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

const miniFeatures = [
  { icon: <Zap className="w-4 h-4 text-neon" />, title: 'Real-time Sync', desc: 'Bi-directional CRM updates.' },
  { icon: <Shield className="w-4 h-4 text-neon" />, title: 'SOC2 Compliant', desc: 'Enterprise-grade security.' },
  { icon: <Globe className="w-4 h-4 text-neon" />, title: 'Global Data', desc: '180+ countries supported.' },
  { icon: <Code2 className="w-4 h-4 text-neon" />, title: 'API First', desc: 'Full programmatic access.' },
];

import { useState, useEffect } from 'react';

export default function Platform() {
  return (
    <section className="border-b border-dashed border-white/10">
      {/* Section header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="p-10 lg:p-20 border-b border-dashed border-white/10"
      >
        <motion.div variants={reveal} className="text-neon text-[11px] font-bold tracking-[0.3em] uppercase mb-4">01. PLATFORM</motion.div>
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
          <motion.div variants={reveal} className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 border border-neon/50 rounded flex items-center justify-center">
                <Zap className="w-3 h-3 text-neon" />
              </div>
              <span className="text-neon text-[10px] tracking-[0.3em] font-medium uppercase">CORE ENGINE</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight">
              Automate your entire<br />revenue stack.
            </h2>
          </motion.div>
          <motion.div variants={reveal} className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex flex-col">
              <p className="text-white/50 text-sm max-w-xs mb-6">Deploy autonomous agents, intelligent workflows, and neural routing to scale your sales motion without adding headcount.</p>
              <div className="flex items-center gap-6">
                <button className="px-6 py-4 bg-white text-black text-xs font-bold tracking-widest hover:bg-neon transition-colors">View documentation</button>
                <button className="text-xs font-medium tracking-widest text-white/60 hover:text-neon flex items-center gap-2 transition-colors">Explore platform <ArrowRight className="w-3 h-3" /></button>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div variants={reveal}>
          <h3 className="text-4xl lg:text-6xl font-light text-white mt-12 tracking-tight">Built for speed.</h3>
          <p className="text-white/50 mt-4 max-w-sm text-sm">Engineered to handle enterprise volume without losing the human touch. Our architecture scales with your demand.</p>
        </motion.div>
      </motion.div>

      {/* Three column grid */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        className="grid grid-cols-1 lg:grid-cols-3 border-b border-dashed border-white/10"
      >
        {/* Empty label col */}
        <motion.div variants={reveal} className="p-10 lg:border-r border-dashed border-white/10 flex flex-col gap-4">
          <div className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Architecture</div>
          <p className="text-white/40 text-xs leading-relaxed">A distributed system built for real-time prospecting at scale.</p>
        </motion.div>

        {/* Terminal */}
        <motion.div variants={reveal} className="p-8 lg:border-r border-dashed border-white/10 border-t lg:border-t-0">
          <Terminal />
          <div className="mt-4">
            <div className="text-white font-semibold text-sm mb-1">Instant Deployment</div>
            <p className="text-white/40 text-xs">Go from signup to active prospecting in under 5 minutes with pre-configured agent templates.</p>
          </div>
        </motion.div>

        {/* Neural routing */}
        <motion.div variants={reveal} className="p-8 border-t lg:border-t-0">
          <NeuralRouting />
          <div className="mt-2">
            <div className="text-white font-semibold text-sm mb-1">Neural Routing</div>
            <p className="text-white/40 text-xs">Intelligent lead distribution based on intent signals, company size, and historical close rates.</p>
          </div>
        </motion.div>
      </motion.div>

      {/* 4-feature mini grid */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="grid grid-cols-2 lg:grid-cols-4"
      >
        {miniFeatures.map((f, i) => (
          <motion.div variants={reveal} key={i} className={`p-8 ${i < 3 ? 'border-r border-dashed border-white/10' : ''} border-t border-dashed border-white/10`}>
            <div className="mb-3">{f.icon}</div>
            <div className="text-white font-medium text-sm mb-1">{f.title}</div>
            <div className="text-white/40 text-xs">{f.desc}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
