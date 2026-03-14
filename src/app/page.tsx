'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Features from '@/components/Features';
import Services from '@/components/Services';
import SocialProof from '@/components/SocialProof';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import WhatsAppFAB from '@/components/WhatsAppFAB';
import CookieConsent from '@/components/CookieConsent';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar onQuoteClick={openModal} />
      <main id="main-content">
        <Hero onQuoteClick={openModal} />
        <About />
        <Features />
        <Services onQuoteClick={openModal} />
        <SocialProof />
        <CTA onQuoteClick={openModal} />
      </main>
      <Footer />
      <QuoteModal isOpen={isModalOpen} onClose={closeModal} />
      <WhatsAppFAB />
      <CookieConsent />
    </>
  );
}
