'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    title: string;
    description: string;
    details?: string[];
    workflow?: { step: string; desc: string }[];
    color: string;
  } | null;
}

export default function ServiceModal({ isOpen, onClose, service }: ServiceModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl glass-card p-8 lg:p-12 pointer-events-auto relative overflow-hidden"
            >
              {/* Decorative Glow */}
              <div className={cn(
                "absolute -top-24 -right-24 w-64 h-64 blur-[100px] opacity-20 rounded-full bg-gradient-to-br",
                service.color
              )} />

              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full glass hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <h3 className="text-3xl lg:text-4xl font-bold mb-6">{service.title}</h3>
                <p className="text-xl text-white/60 mb-10 leading-relaxed">
                  {service.description}
                </p>

                {service.details && (
                  <div className="space-y-6">
                    <h4 className="text-sm uppercase tracking-widest text-white/30 font-bold">Key Capabilities</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {service.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 glass rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-white/80">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.workflow && (
                  <div className="space-y-6">
                    <h4 className="text-sm uppercase tracking-widest text-white/30 font-bold">Core Lead-to-Call Workflow</h4>
                    <div className="space-y-4">
                      {service.workflow.map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full glass flex items-center justify-center text-xs font-bold text-blue-400 shrink-0 border-blue-500/30">
                            {i + 1}
                          </div>
                          <div className="flex-1 p-3 glass rounded-lg border-white/5 flex items-center justify-between group">
                            <span className="text-sm text-white/80 font-medium">{item.step}</span>
                            <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-blue-400 transition-colors" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                    <Zap className="w-5 h-5 fill-current" /> Book This Solution
                  </button>
                  <button 
                    onClick={onClose}
                    className="glass px-8 py-4 rounded-xl font-bold transition-all hover:bg-white/5"
                  >
                    Return to Experience
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
