import React from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCategories from '@/components/ProductCategories';
import BrandsSection from '@/components/BrandsSection';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import ReviewsSection from '@/components/ReviewsSection';
import FAQSection from '@/components/FAQSection';
import CTABanner from '@/components/CTABanner';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import MobileFloatingButtons from '@/components/MobileFloatingButtons';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementBar />
      <Navbar />
      
      <main className="flex-1 pb-16 sm:pb-0"> {/* Padding bottom for mobile sticky buttons */}
        <Hero />
        <ProductCategories />
        <BrandsSection />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <FAQSection />
        <CTABanner />
        <ContactSection />
      </main>
      
      <Footer />
      <MobileFloatingButtons />
    </div>
  );
}