import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [inquirySubject, setInquirySubject] = useState('');

  if (window.location.pathname.startsWith('/admin')) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#1D2939]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectServiceInquiry={setInquirySubject} />
        <ProcessSection />
        <PricingSection onAskAboutPricing={setInquirySubject} />
        <WhyChooseUsSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection prefilledSubject={inquirySubject} />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
