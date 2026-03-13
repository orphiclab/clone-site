import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LayoutDashboard, LineChart, Users, Bot, GitBranch, Plug } from 'lucide-react';

// Subtle canvas grain animation for the dark left panel
function LeftGrainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Dark base
      ctx.clearRect(0, 0, w, h);

      // Radial lime glow that slowly drifts
      const gx = w * (0.35 + 0.05 * Math.sin(t * 0.3));
      const gy = h * (0.5 + 0.04 * Math.cos(t * 0.25));
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, w * 0.7);
      grad.addColorStop(0, 'rgba(198, 249, 31, 0.10)');
      grad.addColorStop(0.5, 'rgba(198, 249, 31, 0.04)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Film grain overlay
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const grainAmount = 18;
      for (let i = 0; i < data.length; i += 4) {
        const g = (Math.random() - 0.5) * grainAmount;
        data[i] = Math.min(255, Math.max(0, data[i] + g));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + g));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + g));
      }
      ctx.putImageData(imageData, 0, 0);

      t += 0.016;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  );
}

function Counter({ to, duration = 2.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(to * ease);
      if (p < 1) requestAnimationFrame(step);
      else setCount(to);
    };
    requestAnimationFrame(step);
  }, [started, to, duration]);

  return (
    <span ref={ref}>
      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(count)}
    </span>
  );
}

// Animated neon line chart
function AnimatedLineChart() {
  const path = "M 0 80 C 30 78, 50 82, 80 70 S 130 55, 165 48 S 215 38, 240 30";
  return (
    <svg viewBox="0 0 240 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
      <motion.path
        d={path}
        fill="none"
        stroke="#c6f91f"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, delay: 0.8, ease: "easeInOut" }}
      />
      <motion.circle cx="240" cy="30" r="4" fill="#c6f91f"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: [0, 1.4, 1] }}
        transition={{ delay: 3, duration: 0.5 }}
      >
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </motion.circle>
    </svg>
  );
}

const navItems = [
  { icon: <LayoutDashboard className="w-3 h-3" />, label: 'Overview' },
  { icon: <LineChart className="w-3 h-3" />, label: 'Live Analytics', active: true },
  { icon: <Users className="w-3 h-3" />, label: 'Pipeline' },
  { icon: <Bot className="w-3 h-3" />, label: 'Agents' },
  { icon: <GitBranch className="w-3 h-3" />, label: 'Workflows' },
  { icon: <Plug className="w-3 h-3" />, label: 'Integration' },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-72px)] grid grid-cols-1 lg:grid-cols-2 border-b border-dashed border-white/10 overflow-hidden">

      {/* ── LEFT SIDE: dark background with canvas grain + subtle grid ── */}
      <div className="absolute left-0 top-0 bottom-0 w-[49.5%] bg-[#05080A] overflow-hidden pointer-events-none z-0">
        {/* Blueprint grid */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(198,249,31,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(198,249,31,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '42px 42px'
          }}
        />
        {/* Animated grain canvas */}
        <LeftGrainCanvas />
      </div>

      {/* ── RIGHT SIDE: vivid bright lime green CSS gradient (matches original exactly) ── */}
      <div className="absolute right-0 top-0 bottom-0 w-[50.5%] overflow-hidden pointer-events-none z-0 hero-grain"
        style={{
          background: `radial-gradient(ellipse 110% 100% at 50% 0%, #d8ff3c 0%, #b8e800 20%, #85b000 42%, #466000 65%, #202e00 82%, #0e1700 100%)`
        }}
      >
        {/* Slow breathing highlight — gives life to the panel */}
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 left-0 right-0 h-2/3 rounded-full"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 50% 20%, rgba(220, 255, 50, 0.45) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      {/* Left content */}
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.12 }}
        className="relative z-10 flex flex-col justify-center px-10 py-16 lg:px-16 xl:px-24 border-r border-dashed border-white/10"
      >
        {/* Beta pill */}
        <motion.div variants={itemVariants} className="flex items-center gap-2 mb-10">
          <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
          <span className="text-white text-[11px] tracking-[0.2em] font-medium uppercase">Public Beta V2.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={itemVariants} className="text-[clamp(3rem,5.2vw,5.5rem)] font-light text-white leading-[0.93] tracking-[-0.035em] mb-8">
          Scale revenue with{' '}
          <span className="text-white/35">autonomous</span>
          {' '}sales agents.
        </motion.h1>

        {/* Subtext */}
        <motion.p variants={itemVariants} className="text-base text-white/50 max-w-[380px] mb-14 leading-relaxed font-light">
          Deploy AI workers that prospect, engage, and book meetings automatically. Focus your team on closing, not chasing.
        </motion.p>

        {/* CTA buttons — ghost/outlined, exactly matching original */}
        <motion.div variants={itemVariants} className="flex items-stretch border border-dashed border-white/20 w-fit">
          <button className="px-8 lg:px-10 py-4 text-neon text-[11px] font-bold tracking-[0.15em] uppercase border-r border-dashed border-white/20 hover:bg-neon hover:text-black transition-all duration-200">
            START FREE TRIAL
          </button>
          <button className="px-8 lg:px-10 py-4 text-white text-[11px] font-bold tracking-[0.15em] uppercase flex items-center gap-2 hover:text-neon transition-colors duration-200">
            BOOK DEMO <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>

      {/* Right: dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-center p-8 lg:p-10 xl:p-14"
      >
        <div
          className="w-full max-w-[540px] rounded-2xl overflow-hidden border border-white/[0.08]"
          style={{
            background: 'rgba(8, 11, 16, 0.85)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.55)',
          }}
        >
          {/* Top bar */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.07]">
            <div className="w-8 h-8 rounded-md bg-neon flex items-center justify-center text-black font-bold text-sm shrink-0">V</div>
            <div className="h-4 bg-white/[0.07] rounded-sm w-36" />
          </div>

          <div className="flex" style={{ height: '430px' }}>
            {/* Sidebar */}
            <div className="w-44 border-r border-white/[0.07] p-3 flex flex-col gap-0.5 shrink-0">
              {navItems.map((item, i) => (
                <div key={i}
                  className={`flex items-center gap-2.5 px-2.5 py-2.5 rounded-md cursor-default text-[11px] ${
                    item.active
                      ? 'bg-neon/10 border border-neon/20 text-neon font-medium'
                      : 'text-white/25'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>

            {/* Main panel */}
            <div className="flex-1 p-5 flex flex-col overflow-hidden">
              {/* Revenue header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-white/35 text-[9px] font-semibold uppercase tracking-[0.22em] mb-2">Revenue Forecast</div>
                  <div className="text-[1.95rem] font-semibold text-white tracking-tighter leading-none">
                    <Counter to={892104.50} duration={2.5} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="bg-neon/15 text-neon text-[9px] font-bold px-1.5 py-0.5 rounded">+12.4%</span>
                    <span className="text-white/25 text-[10px]">vs last month</span>
                  </div>
                </div>
                <div className="text-[9px] text-white/20 bg-white/[0.04] border border-white/[0.07] px-2 py-1 rounded">Q3 2024</div>
              </div>

              <div className="border-t border-white/[0.06] mb-4" />

              {/* Active Deals */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] text-white/35 font-medium">Active Deals</span>
                  <span className="text-white/15 text-xs font-bold tracking-widest">···</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[1.75rem] font-semibold text-white leading-none tracking-tighter">1,248</span>
                  <span className="text-neon text-[10px] font-semibold">+85 this week</span>
                </div>
              </div>

              {/* Line chart area */}
              <div className="flex-1 min-h-0">
                <AnimatedLineChart />
              </div>

              {/* Day labels */}
              <div className="grid grid-cols-7 text-center mt-1 mb-3">
                {['MON','TUE','WED','THU','FRI','SAT','SUN'].map(d => (
                  <span key={d} className="text-[8px] text-white/15 tracking-[0.05em]">{d}</span>
                ))}
              </div>

              {/* Prev / Next */}
              <div className="flex justify-between pt-3 border-t border-white/[0.06]">
                <button className="text-[10px] text-white/25 hover:text-white tracking-widest transition-colors">← PREV</button>
                <button className="text-[10px] text-white/25 hover:text-white tracking-widest transition-colors">NEXT →</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
