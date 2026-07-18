import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Hexagon, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Brands', href: '#brands' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80; // Offset for navbar
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-white shadow-md py-3 dark:bg-card dark:shadow-black/20'
            : 'bg-white/95 backdrop-blur-sm py-4 dark:bg-card/95'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => scrollToSection(e, 'body')}
            className="flex items-center gap-2 group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 text-primary">
              <Hexagon className="w-10 h-10 fill-primary/10 stroke-[1.5]" />
              <Zap className="w-4 h-4 absolute text-secondary fill-secondary" />
            </div>
            <span className="font-heading font-bold text-xl md:text-2xl text-foreground tracking-tight group-hover:text-primary transition-colors">
              Shreeji Hardware
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="tel:+910000000000"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-md text-sm font-semibold transition-all hover-elevate shadow-sm"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="p-2 lg:hidden text-foreground hover:bg-muted rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] md:top-[68px] left-0 w-full bg-white dark:bg-card z-40 lg:hidden shadow-lg border-b border-border overflow-hidden"
          >
            <nav className="flex flex-col p-4 px-6 gap-4">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.name} className="border-b border-border/50 pb-2 last:border-0 last:pb-0">
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="block py-2 text-lg font-medium text-foreground hover:text-primary"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="tel:+910000000000"
                className="mt-2 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-md text-base font-semibold"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}