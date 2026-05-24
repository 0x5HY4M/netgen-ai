'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Comparison from '@/components/Comparison';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);

  return (
    <main className="relative">
      <Navbar onBookDemo={openContact} />
      <Hero onLaunch={openContact} />
      <Services />
      <Comparison onBookConsultation={openContact} />
      <Footer onContactClick={openContact} />
      
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </main>
  );
}
