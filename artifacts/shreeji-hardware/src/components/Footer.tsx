import React from 'react';
import { Hexagon, Zap, ArrowUp } from 'lucide-react';
import { FaFacebook, FaInstagram, FaGoogle } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-primary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-4 inline-flex" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
              <div className="relative flex items-center justify-center w-8 h-8 text-white">
                <Hexagon className="w-8 h-8 fill-white/10 stroke-[1.5]" />
                <Zap className="w-3 h-3 absolute text-secondary fill-secondary" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                Shreeji Hardware
              </span>
            </a>
            <p className="text-primary-foreground/70 text-sm mb-6 leading-relaxed">
              Your trusted neighborhood hardware showroom in Nana Chiloda. Providing premium fittings, tools, and building solutions.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary hover:text-white transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary hover:text-white transition-colors">
                <FaGoogle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Products', 'Brands', 'About Us', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-primary-foreground/70 hover:text-secondary transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-white">Categories</h4>
            <ul className="space-y-2">
              {['Door Hardware', 'Kitchen Fittings', 'Bathroom Accessories', 'Power Tools', 'Fasteners', 'Cabinet Hardware'].map((item) => (
                <li key={item}>
                  <a href="#products" className="text-primary-foreground/70 hover:text-secondary transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-white">Store Location</h4>
            <address className="not-italic text-sm text-primary-foreground/70 space-y-2">
              <p>Near Royal Arcade,</p>
              <p>Nana Chiloda,</p>
              <p>Ahmedabad, Gujarat 382330</p>
              <div className="pt-2">
                <p className="font-medium text-white mt-2">Phone:</p>
                <p>+91 XXXXX XXXXX</p>
              </div>
              <div>
                <p className="font-medium text-white mt-2">Email:</p>
                <p>contact@shreejihardware.com</p>
              </div>
            </address>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/60 text-center md:text-left">
            © {new Date().getFullYear()} Shreeji Hardware. All rights reserved. 
            <span className="block mt-1 opacity-50">Note: Contains placeholder content for demo purposes.</span>
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}