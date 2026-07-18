import React from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function CTABanner() {
  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      {/* Subtle background pattern/gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-[50%] -left-[10%] w-[70%] h-[200%] rounded-full bg-secondary blur-[120px]" />
        <div className="absolute top-[20%] right-[5%] w-[40%] h-[150%] rounded-full bg-blue-400 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-6 max-w-3xl mx-auto leading-tight">
          Need Hardware for Your Next Project?
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
          Visit our showroom in Nana Chiloda to explore our range, or contact us today for product inquiries and expert advice. We're ready to help.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+910000000000" // PLACEHOLDER
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-md text-lg font-bold transition-all shadow-lg hover-elevate"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://wa.me/910000000000" // PLACEHOLDER
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] text-white hover:bg-[#15803d] px-8 py-4 rounded-md text-lg font-bold transition-all shadow-lg hover-elevate border border-[#16A34A]/20"
          >
            <FaWhatsapp className="w-6 h-6" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}