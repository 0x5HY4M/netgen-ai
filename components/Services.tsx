'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Globe, Workflow, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import ServiceModal from './ServiceModal';

const services = [
  {
    title: "AI Voice Calling Agent",
    description: "Autonomous 24/7 AI receptionist handling bookings, FAQs, multi-language support, and urgent call transfers.",
    benefits: ["Replaces $2,000-$3,000 staff costs", "Zero wait times for customers", "Multilingual capabilities"],
    details: [
      "24/7 Booking & Appointments",
      "Automated WhatsApp Follow-ups",
      "Multi-language Support (30+)",
      "Urgent Live Call Transfers"
    ],
    price: "From $400/Month",
    icon: Phone,
    color: "from-blue-600 to-cyan-400",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600",
  },
  {
    title: "Premium Website Redesign",
    description: "Turning slow, outdated sites into sub-2s loading, SEO-optimized, responsive premium experiences.",
    benefits: ["Optimized for conversions", "Sub-2s page load speeds", "Immersive 3D integrations"],
    details: [
      "Custom 3D Scene Integrations",
      "SEO & Core Web Vitals Optimization",
      "Conversion Rate Focused UX",
      "Mobile-First Progressive Web App"
    ],
    price: "Custom Pricing",
    icon: Globe,
    color: "from-purple-600 to-pink-400",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600",
  },
  {
    title: "EstateFlow CRM",
    description: "Cloud-based real estate platform with an automated Lead-to-Call workflow.",
    benefits: ["<5s lead response time", "Automated lead tracking", "Seamless Twilio integration"],
    workflow: [
      { step: "Lead Arrives", desc: "Facebook/Web lead captured" },
      { step: "Saved & Assigned", desc: "CRM logs and assigns to agent" },
      { step: "System Calls Agent", desc: "Automated outbound call to agent" },
      { step: "CRM Dials Customer", desc: "Dials the new lead immediately" },
      { step: "Calls Bridged Live", desc: "Agent and lead connected in <5s" }
    ],
    price: "$300 - $1,000/Month",
    icon: Workflow,
    color: "from-orange-600 to-yellow-400",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600",
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const openModal = (service: typeof services[0]) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <section id="services" ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left side: Text content */}
            <div className="relative h-[400px]">
              {services.map((service, index) => {
                const range = [index / services.length, (index + 1) / services.length];
                const opacity = useTransform(scrollYProgress, range, [0, 1], {
                  clamp: index !== 0,
                });
                const nextOpacity = useTransform(scrollYProgress, [(index + 0.8) / services.length, (index + 1) / services.length], [1, 0]);
                
                const finalOpacity = index === services.length - 1 ? opacity : useTransform(
                  [opacity, nextOpacity],
                  ([o, n]) => Math.min(o as number, n as number)
                );

                return (
                  <motion.div
                    key={index}
                    style={{ opacity: finalOpacity }}
                    className="absolute inset-0 flex flex-col justify-center"
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20",
                      service.color
                    )}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-4xl font-bold mb-4">{service.title}</h3>
                    <p className="text-xl text-white/60 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-10">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3 text-white/80">
                          <CheckCircle2 className="w-5 h-5 text-blue-400" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-6">
                      <span className="text-2xl font-bold text-blue-400">{service.price}</span>
                      <button 
                        onClick={() => openModal(service)}
                        className="flex items-center gap-2 font-semibold hover:gap-3 transition-all text-white/90 group cursor-pointer"
                      >
                        Learn More <ArrowRight className="w-5 h-5 group-hover:text-blue-400" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right side: Visual representation */}
            <div className="relative aspect-square">
              {services.map((service, index) => {
                const range = [index / services.length, (index + 1) / services.length];
                const scale = useTransform(scrollYProgress, range, [0.8, 1]);
                const opacity = useTransform(scrollYProgress, range, [0, 1]);
                const y = useTransform(scrollYProgress, range, [100, 0]);

                return (
                  <motion.div
                    key={index}
                    style={{ scale, opacity, y }}
                    className="absolute inset-0 glass-card overflow-hidden group"
                  >
                    {/* Background Image with Neon Glow */}
                    <div className="absolute inset-0">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                      />
                      <div className={cn(
                        "absolute inset-0 opacity-40 bg-gradient-to-br mix-blend-overlay",
                        service.color
                      )} />
                      {/* Neon glow layer */}
                      <div className={cn(
                        "absolute inset-0 opacity-20 blur-2xl transition-opacity group-hover:opacity-40",
                        service.color.replace('from-', 'bg-')
                      )} />
                    </div>

                    <div className="relative h-full z-10 flex flex-col items-center justify-center text-center p-8">
                       <div className={cn(
                         "w-24 h-24 rounded-3xl glass flex items-center justify-center mb-8 animate-float shadow-2xl",
                         "border-white/20"
                       )}>
                         <service.icon className="w-12 h-12 text-white" />
                       </div>
                       
                       <div className="glass px-6 py-4 rounded-xl inline-block backdrop-blur-2xl">
                         <span className="text-xs font-mono tracking-tighter opacity-50 uppercase">Infrastructure: </span>
                         <span className="text-xs font-mono text-green-400">READY_TO_DEPLOY</span>
                       </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ServiceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        service={selectedService} 
      />
    </section>
  );
}
