'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Cpu, BarChart3, Clock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { label: "80% Cost Reduction", sub: "vs Hiring Staff", icon: BarChart3 },
  { label: "24/7 AI Availability", sub: "Year-Round", icon: Clock },
  { label: "<5s Lead-to-Call", sub: "Connection Speed", icon: Zap },
];

export default function Navbar({ onBookDemo }: { onBookDemo: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 w-full"
    >
      {/* Stats Bar */}
      <div className="bg-blue-600/10 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2">
          <div className="flex lg:grid lg:grid-cols-3 divide-x divide-white/10 overflow-x-auto no-scrollbar whitespace-nowrap lg:whitespace-normal">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center justify-center gap-2 lg:gap-3 px-4 flex-shrink-0">
                <stat.icon className="w-3 h-3 lg:w-4 h-4 text-blue-400" />
                <div className="text-[9px] lg:text-[10px] uppercase tracking-wider">
                  <span className="font-bold text-white">{stat.label}</span>
                  <span className="text-white/40 ml-1 lg:ml-2 hidden sm:inline">{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="glass mx-auto mt-4 max-w-5xl rounded-full px-6 py-3 backdrop-blur-xl border-white/10 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">NexGen AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Solutions', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={onBookDemo}
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-50 transition-all active:scale-95"
            >
              Book a Demo
            </button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 p-6 glass rounded-2xl border-white/10"
        >
          <div className="flex flex-col gap-4">
            {['Services', 'Solutions', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-white/70 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                setIsOpen(false);
                onBookDemo();
              }}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl text-lg font-bold"
            >
              Book a Demo
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
