import { Cpu, Zap, BarChart, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const cards = [
    { title: "Autonomous Prospecting", desc: "Our AI agents continuously scan the web to find your ideal customer profile and enrich contact data automatically.", icon: <Cpu className="w-5 h-5 text-neon" /> },
    { title: "Hyper-Personalization", desc: "Craft bespoke messages for every prospect using real-time data integration and deep learning models.", icon: <Zap className="w-5 h-5 text-neon" /> },
    { title: "Predictive Analytics", desc: "Forecast your revenue pipeline with 99.9% accuracy using our proprietary predictive engine.", icon: <BarChart className="w-5 h-5 text-neon" /> },
    { title: "Enterprise Security", desc: "Your data is protected by military-grade encryption and SOC 2 Type II certified infrastructure.", icon: <ShieldAlert className="w-5 h-5 text-neon" /> }
  ];

  const revealVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <section className="border-b border-dashed border-white/10">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
        className="p-10 lg:p-20 border-b border-dashed border-white/10"
      >
        <h2 className="text-4xl lg:text-6xl font-light tracking-tighter text-white max-w-3xl leading-tight">
          Why rely on human limitations when you can <span className="opacity-50">automate everything.</span>
        </h2>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      >
        {cards.map((card, i) => (
          <motion.div 
            variants={revealVariants}
            key={i} 
            className={`p-10 border-white/10 ${i !== cards.length - 1 ? 'lg:border-r lg:border-dashed' : ''} ${(i === 0 || i === 2) ? 'md:border-r md:border-dashed' : ''} ${i > 1 ? 'border-t border-dashed lg:border-t-0' : (i === 1 ? 'border-t border-dashed md:border-t-0' : '')}`}
          >
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center mb-6">
              {card.icon}
            </div>
            <h3 className="text-xl font-medium text-white mb-3 tracking-tight">{card.title}</h3>
            <p className="text-sm font-light leading-relaxed text-white/50">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Stat Cards Row */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 border-t border-dashed border-white/10"
      >
         <motion.div variants={revealVariants} className="p-10 lg:p-16 border-b md:border-b-0 md:border-r border-dashed border-white/10 flex items-center gap-6 group hover:bg-white/5 transition-colors cursor-default">
            <div className="text-neon text-4xl font-light group-hover:-translate-y-2 transition-transform duration-300">↑</div>
            <div>
              <div className="text-4xl text-white font-light tracking-tight mb-2">60%</div>
              <div className="text-xs uppercase tracking-widest text-white/50 group-hover:text-neon transition-colors duration-300">Training time reduction</div>
            </div>
         </motion.div>
         <motion.div variants={revealVariants} className="p-10 lg:p-16 flex items-center gap-6 group hover:bg-white/5 transition-colors cursor-default">
            <div className="text-neon text-4xl font-light group-hover:-translate-y-2 transition-transform duration-300">↑</div>
            <div>
              <div className="text-4xl text-white font-light tracking-tight mb-2">$2.3M</div>
              <div className="text-xs uppercase tracking-widest text-white/50 group-hover:text-neon transition-colors duration-300">Annual efficiency savings</div>
            </div>
         </motion.div>
      </motion.div>
    </section>
  );
}
