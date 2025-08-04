'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Coaching from '@/components/Coaching';
import Countries from '@/components/Countries';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollToTop/>
      <Header />
      <Hero />
      <Services />
      <Coaching />
      <Countries />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}