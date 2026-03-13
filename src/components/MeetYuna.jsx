import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect } from 'react';
import { User, Smile, Droplet, Layers, ArrowRight } from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

// Rotating radar/orchestration animation
function RadarAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center min-h-[280px]">
      <div className="relative w-52 h-52">
        {/* Outer rings */}
        {[1, 0.65, 0.35].map((scale, i) => (
          <div key={i} className="absolute inset-0 rounded-full border border-neon/20" style={{ transform: `scale(${scale})`, top: `${(1-scale)*50}%`, left: `${(1-scale)*50}%`, width: `${scale*100}%`, height: `${scale*100}%`, position: 'absolute' }} />
        ))}
        
        {/* Rotating sweep */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <radialGradient id="sweep" cx="50%" cy="50%">
                <stop offset="0%" stopColor="#c6f91f" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#c6f91f" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Sweep wedge */}
            <path d="M 100 100 L 100 10 A 90 90 0 0 1 170 145 Z" fill="url(#sweep)" />
            {/* Leading edge line */}
            <line x1="100" y1="100" x2="100" y2="10" stroke="#c6f91f" strokeWidth="1.5" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-neon" />
        
        {/* Blip dots that appear in the scan */}
        {[[30, 40], [65, 25], [55, 65]].map(([cx, cy], i) => (
          <motion.div key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-neon"
            style={{ left: `${cx}%`, top: `${cy}%` }}
            animate={{ opacity: [0, 1, 0.6, 1, 0], scale: [0, 1.5, 1, 1.5, 0] }}
            transition={{ delay: i * 1.2, duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="absolute bottom-6 left-6">
        <div className="text-white font-bold text-sm tracking-widest uppercase">INTELLIGENT ORCHESTRATION</div>
        <p className="text-white/40 text-xs mt-1 max-w-[200px]">Yuna organizes and prioritizes every task to ensure efficient execution.</p>
      </div>
    </div>
  );
}

// Real-time notifications feed
const notifications = [
  { icon: '🎯', label: 'YUNA ALERT', status: 'PROCESSING', color: 'neon' },
  { icon: '🎨', label: 'FIGMA UPDATE', status: 'SYNCING', color: 'white/30' },
  { icon: 'f', label: 'FACEBOOK ALERT', status: 'UPDATING', color: 'white/30' },
  { icon: 'in', label: 'LINKEDIN NOTIFICATION', status: 'CHECKING', color: 'white/30' },
];

function NotificationFeed() {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % notifications.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-white font-bold text-sm tracking-wide">REAL-TIME INSIGHTS</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
          <span className="text-neon text-[10px] font-bold tracking-widest">LIVE</span>
        </div>
      </div>
      <p className="text-white/40 text-xs mb-4">Stay updated with Yuna's live notifications across all your platforms.</p>
      
      <div className="space-y-2">
        {notifications.map((n, i) => (
          <motion.div key={i}
            animate={{ opacity: i <= activeIdx ? 1 : 0.3 }}
            className="flex items-center justify-between py-2.5 border-b border-white/5"
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold ${i === 0 ? 'bg-neon/20 text-neon border border-neon/30' : 'bg-white/5 text-white/40 border border-white/10'}`}>
                {n.icon}
              </div>
              <span className={`text-[10px] font-bold tracking-widest ${i === 0 ? 'text-neon' : 'text-white/50'}`}>{n.label}</span>
            </div>
            <span className="text-white/30 text-[9px] tracking-widest">{n.status}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Icon grid with glowing pulse
const iconGrid = [
  [User, User, Smile, null],
  [Droplet, Layers, Smile, 'YUNA'],
  [Smile, User, Smile, 'YUNA'],
  [null, 'YUNA', null, null],
];

function IconGrid() {
  const [glowCell, setGlowCell] = useState([1, 2]);
  useEffect(() => {
    const t = setInterval(() => {
      setGlowCell([Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)]);
    }, 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="p-5 grid grid-cols-4 gap-2 h-full content-start pt-6">
      {iconGrid.map((row, ri) =>
        row.map((Cell, ci) => {
          const isGlow = ri === glowCell[0] && ci === glowCell[1];
          return (
            <motion.div key={`${ri}-${ci}`}
              animate={isGlow ? { boxShadow: ['0 0 0 rgba(198,249,31,0)', '0 0 12px rgba(198,249,31,0.5)', '0 0 0 rgba(198,249,31,0)'], borderColor: ['rgba(255,255,255,0.08)', 'rgba(198,249,31,0.5)', 'rgba(255,255,255,0.08)'] } : {}}
              transition={{ duration: 1.2 }}
              className="w-full aspect-square rounded-lg border border-white/10 bg-white/5 flex items-center justify-center"
            >
              {Cell === 'YUNA' ? (
                <span className="text-[8px] font-bold text-white/40">YUNA</span>
              ) : Cell ? (
                <Cell className="w-4 h-4 text-white/30" />
              ) : null}
            </motion.div>
          );
        })
      )}
    </div>
  );
}

export default function MeetYuna() {
  return (
    <section className="border-b border-dashed border-white/10">
      {/* Section header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="p-10 lg:p-20 border-b border-dashed border-white/10"
      >
        <motion.div variants={reveal} className="text-neon text-[11px] font-bold tracking-[0.3em] uppercase mb-6">02. MEET YUNA</motion.div>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
          <motion.h2 variants={reveal} className="text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight max-w-2xl">
            Automate your entire<br />revenue stack with Yuna.
          </motion.h2>
          <motion.div variants={reveal} className="flex flex-col gap-4 items-start lg:items-end">
            <p className="text-white/50 text-sm max-w-sm">Deploy Yuna's autonomous agents, intelligent workflows, and neural routing to scale your sales motion without adding headcount.</p>
            <div className="flex items-center gap-6">
              <button className="px-6 py-4 bg-white text-black text-xs font-bold tracking-widest hover:bg-neon transition-colors">Start with Yuna</button>
              <button className="text-xs font-medium tracking-widest text-white/60 hover:text-neon flex items-center gap-2 transition-colors">See how it works <ArrowRight className="w-3 h-3" /></button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* 3-column widget grid */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        className="grid grid-cols-1 lg:grid-cols-3 min-h-[360px]"
      >
        {/* Radar */}
        <motion.div variants={reveal} className="border-b lg:border-b-0 border-r border-dashed border-white/10 relative overflow-hidden">
          <RadarAnimation />
        </motion.div>
        {/* Notifications */}
        <motion.div variants={reveal} className="border-b lg:border-b-0 border-r border-dashed border-white/10">
          <NotificationFeed />
        </motion.div>
        {/* Icon grid */}
        <motion.div variants={reveal}>
          <IconGrid />
        </motion.div>
      </motion.div>

      {/* Stat row */}
      <div className="border-t border-dashed border-white/10 flex items-center">
        <div className="p-10 lg:p-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-neon text-6xl lg:text-8xl font-light tracking-tight"
          >
            150%
          </motion.div>
          <div className="text-white/40 text-xs uppercase tracking-widest mt-2">Increase in pipeline efficiency</div>
        </div>
      </div>
    </section>
  );
}
