'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Calendar, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] cursor-pointer"
          />

          <div className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-xl glass-card p-8 pointer-events-auto relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-24 -left-24 w-64 h-64 blur-[100px] opacity-10 rounded-full bg-blue-600" />
              
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full glass hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-2">Launch Your AI Agent</h3>
                <p className="text-white/40 mb-8">Choose how you'd like to proceed with NexGen AI.</p>

                <div className="space-y-4">
                  <button className="w-full group p-6 glass rounded-2xl hover:bg-white/5 transition-all text-left flex items-center justify-between border-white/10 hover:border-blue-500/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-lg">Book a Demo Call</div>
                        <div className="text-sm text-white/40">15-min strategy session with our team</div>
                      </div>
                    </div>
                    <Send className="w-5 h-5 text-white/20 group-hover:text-blue-400 transition-colors" />
                  </button>

                  <button className="w-full group p-6 glass rounded-2xl hover:bg-white/5 transition-all text-left flex items-center justify-between border-white/10 hover:border-green-500/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center text-green-400">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-lg">Chat on WhatsApp</div>
                        <div className="text-sm text-white/40">Instant response for urgent queries</div>
                      </div>
                    </div>
                    <Send className="w-5 h-5 text-white/20 group-hover:text-green-400 transition-colors" />
                  </button>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="Name" 
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                      />
                      <input 
                        type="email" 
                        placeholder="Email" 
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                      />
                    </div>
                    <textarea 
                      placeholder="How can we help?" 
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                    />
                    <button className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-blue-50 transition-all active:scale-95">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
