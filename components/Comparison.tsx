'use client';

import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, Minus } from 'lucide-react';

const comparison = [
  {
    feature: "Customer Response Time",
    without: "15-30 Minutes (Manual)",
    with: "<5 Seconds (Automated)",
    better: true,
  },
  {
    feature: "Monthly Staff Overhead",
    without: "$3,000 - $5,000 / Person",
    with: "$400 - $1,000 (AI Agent)",
    better: true,
  },
  {
    feature: "Availability",
    without: "9 AM - 5 PM (Business Hours)",
    with: "24/7/365 (Non-Stop)",
    better: true,
  },
  {
    feature: "Lead Capture & CRM Sync",
    without: "Manual Entry (Prone to Error)",
    with: "Instant & Error-Free",
    better: true,
  },
  {
    feature: "SEO & Performance",
    without: "Slow (3s+ Load Time)",
    with: "Sub-2s Ultra-Fast",
    better: true,
  },
];

export default function Comparison({ onBookConsultation }: { onBookConsultation: () => void }) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">The NexGen Advantage</h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Compare how our AI-driven solutions outperform traditional business models 
            in every critical metric.
          </p>
        </div>

        <div className="glass-card overflow-hidden border-white/5">
          <div className="grid grid-cols-3 bg-white/5 p-6 border-b border-white/10 font-bold text-lg tracking-tight">
            <div className="text-white/40">METRIC</div>
            <div className="text-red-400/80">WITHOUT US</div>
            <div className="text-blue-400">WITH NEXGEN AI</div>
          </div>
          
          <div className="divide-y divide-white/5">
            {comparison.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid grid-cols-3 p-6 items-center hover:bg-white/[0.02] transition-colors"
              >
                <div className="font-medium text-white/80">{item.feature}</div>
                <div className="flex items-center gap-2 text-white/40">
                  <XCircle className="w-4 h-4 text-red-500/50" />
                  {item.without}
                </div>
                <div className="flex items-center gap-2 text-blue-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  {item.with}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 p-8 glass-card bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/20 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-2xl font-bold mb-2">Ready to see the difference?</h3>
            <p className="text-white/60">Calculate your potential savings with a free 15-min consultation.</p>
          </div>
          <button 
            onClick={onBookConsultation}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all whitespace-nowrap active:scale-95 shadow-lg shadow-blue-500/20"
          >
            Book My Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
