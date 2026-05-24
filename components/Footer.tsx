'use client';

import { Cpu, Mail, Globe, Share2, MessageCircle, ExternalLink } from 'lucide-react';

const techStack = [
  "Next.js", "Supabase", "Twilio", "Mobile-First PWA", "WhatsApp Business API"
];

const socialIcons = [
  { Icon: Globe, label: "Website" },
  { Icon: Share2, label: "Share" },
  { Icon: MessageCircle, label: "Chat" },
  { Icon: ExternalLink, label: "Social" },
];

export default function Footer({ onContactClick }: { onContactClick: () => void }) {
  return (
    <footer className="pt-24 pb-12 border-t border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-2xl tracking-tight">NexGen AI</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
              We build the intelligent infrastructure that powers the next generation 
              of high-performance businesses. Automate. Scale. Dominate.
            </p>
            <div className="flex gap-4">
              {socialIcons.map(({ Icon, label }, i) => (
                <a key={i} href="#" aria-label={label} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all text-white/60 hover:text-white">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/30">Company</h4>
            <ul className="space-y-4 text-white/60">
              {['Services', 'Case Studies', 'About Us', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="hover:text-blue-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/30">Contact</h4>
            <button 
              onClick={onContactClick}
              className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group text-left"
            >
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:bg-blue-600/20 group-hover:border-blue-500/50 transition-all">
                <Mail className="w-5 h-5" />
              </div>
              contact@nexgenai.com
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5">
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-tighter">
                {tech}
              </span>
            ))}
          </div>
          <p className="text-sm text-white/20 font-mono">
            &copy; 2026 NEXGEN AI SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
