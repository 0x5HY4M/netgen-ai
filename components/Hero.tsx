'use client';

import { motion } from 'framer-motion';
import HeroOrb from './HeroOrb';
import { ChevronRight, Play } from 'lucide-react';

export default function Hero({ onLaunch }: { onLaunch: () => void }) {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs font-medium tracking-wider uppercase text-blue-400">
              The Future of Business Efficiency
            </span>
          </div>

          <h1 className="text-5xl lg:text-8xl font-extrabold leading-[1.1] mb-8 tracking-tighter">
            Modernize Operations <br />
            <span className="text-gradient">Through AI Automation</span>
          </h1>

          <p className="text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
            NexGen AI Solutions empowers agencies and enterprises with bespoke 3D-integrated 
            AI workflows that slash overhead costs and drive instant customer engagement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onLaunch}
              className="group relative bg-white text-black px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Launch My AI Agent <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="glass px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-white/10 transition-all active:scale-95">
              <Play className="w-5 h-5 fill-current" /> Watch Showreel
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#030303] bg-neutral-800" />
              ))}
            </div>
            <p className="text-sm text-white/40">
              Trusted by <span className="text-white font-semibold">500+</span> forward-thinking companies
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <HeroOrb />
          {/* Decorative rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-10 animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10 animate-[spin_30s_linear_infinite_reverse]" />
        </motion.div>
      </div>
    </section>
  );
}
