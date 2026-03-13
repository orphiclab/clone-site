import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useState } from 'react';

const reveal = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const starterFeatures = [
  '1 Autonomous Agent',
  '1,000 Contacts per month',
  'Basic personalization',
  'Email & LinkedIn integration',
  'Standard analytics',
];

const growthFeatures = [
  '5 Autonomous Agents',
  '10,000 Contacts per month',
  'Deep AI personalization',
  'Multi-channel sequences',
  'Advanced CRM syncing',
  'Priority support',
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="border-b border-dashed border-white/10">
      {/* Header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="p-10 lg:p-20 border-b border-dashed border-white/10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8"
      >
        <div>
          <motion.div variants={reveal} className="text-neon text-[11px] font-bold tracking-[0.3em] uppercase mb-6">04. PRICING</motion.div>
          <motion.h2 variants={reveal} className="text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Transparent pricing .
          </motion.h2>
          <motion.p variants={reveal} className="text-white/50 text-sm mt-4">
            Start small and scale as you grow. No hidden fees.
          </motion.p>
        </div>

        {/* Toggle */}
        <motion.div variants={reveal} className="flex items-center gap-0 border border-dashed border-white/20 shrink-0">
          <button onClick={() => setYearly(false)}
            className={`px-6 py-3 text-[11px] font-bold tracking-widest transition-colors ${!yearly ? 'bg-neon text-black' : 'text-white/60 hover:text-white'}`}>
            Monthly
          </button>
          <button onClick={() => setYearly(true)}
            className={`px-6 py-3 text-[11px] font-bold tracking-widest border-l border-dashed border-white/20 transition-colors ${yearly ? 'bg-neon text-black' : 'text-white/60 hover:text-white'}`}>
            Yearly
          </button>
        </motion.div>
      </motion.div>

      {/* Cards */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        className="grid grid-cols-1 lg:grid-cols-2"
      >
        {/* Starter */}
        <motion.div variants={reveal} className="p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-dashed border-white/10 flex flex-col">
          <div className="inline-flex px-3 py-1 border border-dashed border-white/20 rounded text-[10px] text-white mb-6 w-fit">Starter</div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-6xl font-light text-white tracking-tight">${yearly ? 39 : 49}</span>
            <span className="text-white/40 text-sm">/ month</span>
          </div>
          {yearly && <div className="text-neon text-[10px] mb-6">Save 20% with yearly billing</div>}
          <p className="text-white/40 text-sm mb-10 max-w-sm leading-relaxed">
            Perfect for small teams and startups looking to automate their initial outbound motions.
          </p>
          <ul className="space-y-3 mb-12 flex-1">
            {starterFeatures.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <Check className="w-4 h-4 text-white/30 shrink-0" />
                <span className="text-white/70">{f}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-5 border border-dashed border-white/20 text-white text-[11px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors mt-auto">
            Start Free Trial
          </button>
        </motion.div>

        {/* Growth */}
        <motion.div variants={reveal} className="p-10 lg:p-16 relative flex flex-col bg-white/[0.02]">
          <div className="flex items-center justify-between mb-6">
            <div className="inline-flex px-3 py-1 border border-dashed border-neon/40 rounded text-[10px] text-neon w-fit">Growth</div>
            <span className="text-[9px] font-bold bg-neon text-black px-2 py-1 tracking-widest rounded-sm">MOST POPULAR</span>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-6xl font-light text-white tracking-tight">${yearly ? 119 : 149}</span>
            <span className="text-white/40 text-sm">/ month</span>
          </div>
          {yearly && <div className="text-neon text-[10px] mb-6">Save 20% with yearly billing</div>}
          <p className="text-white/40 text-sm mb-10 max-w-sm leading-relaxed">
            For growing revenue teams scaling their operations and needing advanced CRM workflows.
          </p>
          <ul className="space-y-3 mb-12 flex-1">
            {growthFeatures.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <Check className="w-4 h-4 text-neon shrink-0" />
                <span className="text-white/70">{f}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-5 bg-white text-black text-[11px] font-bold tracking-widest uppercase hover:bg-neon transition-colors mt-auto">
            Schedule a call
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
