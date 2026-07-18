import React from 'react';
import { motion } from 'framer-motion';
import { Phone, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import heroImg from '@assets/generated_images/hero.jpg';

export default function Hero() {
  const trustBadges = [
    'Quality Products',
    'Local Service',
    'Multiple Categories',
    'Customer Support',
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Shreeji Hardware Showroom"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Navy gradient overlay for dark contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40 dark:from-primary/95 dark:via-primary/90 dark:to-primary/70" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground font-semibold text-xs md:text-sm tracking-wider uppercase rounded-sm mb-6 shadow-sm">
              Nana Chiloda's Premier Hardware Store
            </span>
            <h1 className="text-4xl sm:text-[38px] md:text-5xl lg:text-[56px] font-heading font-bold text-white leading-[1.1] mb-6 tracking-tight">
              Your Trusted Hardware Store in Nana Chiloda
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium mb-10 max-w-2xl leading-relaxed">
              Quality hardware products, fittings, tools, and building essentials for homes, contractors, and businesses. Expert advice with neighborhood service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="tel:+910000000000"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white border border-white/20 hover:bg-primary/90 hover:border-white/40 px-6 py-4 rounded-md text-base font-semibold transition-all hover-elevate"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] text-white hover:bg-[#15803d] px-6 py-4 rounded-md text-base font-semibold transition-all shadow-md hover-elevate"
              >
                <FaWhatsapp className="w-5 h-5 text-xl" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-y-3 gap-x-6 text-white/90 text-sm md:text-base font-medium"
          >
            {trustBadges.map((badge, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}