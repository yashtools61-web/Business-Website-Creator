import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      // Reset after a while
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-4"
          >
            Get In Touch
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            Have a question about a product? Need a quote for a bulk order? Contact us via the form below or visit our store.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm"
          >
            <h3 className="text-2xl font-heading font-bold text-foreground mb-6">Send us a Message</h3>
            
            {formState === 'success' ? (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-6 text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-foreground">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-background border border-input rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      className="w-full bg-background border border-input rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                      placeholder="+91"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-semibold text-foreground">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-background border border-input rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">Your Requirement / Message *</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-background border border-input rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-y"
                    placeholder="I am looking for..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-6 py-3 rounded-md transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
                >
                  {formState === 'loading' ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="w-5 h-5" /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address Card */}
              <div className="bg-muted/50 p-6 rounded-xl border border-border flex flex-col gap-3">
                <div className="w-10 h-10 bg-white dark:bg-card rounded-full flex items-center justify-center text-primary shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Visit Store</h4>
                  {/* PLACEHOLDER ADDRESS */}
                  <p className="text-muted-foreground mt-1 text-sm">
                    Shreeji Hardware,<br/>
                    Near Royal Arcade,<br/>
                    Nana Chiloda, Ahmedabad,<br/>
                    Gujarat 382330
                  </p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-muted/50 p-6 rounded-xl border border-border flex flex-col gap-3">
                <div className="w-10 h-10 bg-white dark:bg-card rounded-full flex items-center justify-center text-primary shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Contact Us</h4>
                  <div className="mt-1 space-y-2 text-sm">
                    {/* PLACEHOLDER CONTACT */}
                    <a href="tel:+910000000000" className="text-muted-foreground hover:text-primary flex items-center gap-2">
                      <Phone className="w-4 h-4" /> +91 XXXXX XXXXX
                    </a>
                    <a href="mailto:contact@shreejihardware.com" className="text-muted-foreground hover:text-primary flex items-center gap-2">
                      <Mail className="w-4 h-4" /> email@example.com
                    </a>
                    <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="text-[#16A34A] hover:text-[#15803d] font-semibold flex items-center gap-2">
                      <FaWhatsapp className="w-4 h-4" /> WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-muted/50 p-6 rounded-xl border border-border flex flex-col gap-3 sm:col-span-2">
                <div className="w-10 h-10 bg-white dark:bg-card rounded-full flex items-center justify-center text-primary shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Business Hours</h4>
                  {/* PLACEHOLDER HOURS */}
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-muted-foreground max-w-sm">
                    <span className="font-medium">Monday - Saturday:</span>
                    <span>9:00 AM – 8:00 PM</span>
                    <span className="font-medium text-destructive">Sunday:</span>
                    <span>10:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Maps Placeholder */}
            <div className="w-full h-[250px] bg-muted rounded-xl border border-border overflow-hidden relative flex flex-col items-center justify-center text-center p-6">
              <MapPin className="w-10 h-10 text-muted-foreground mb-2 opacity-50" />
              <p className="text-sm text-muted-foreground font-medium">Google Maps Embed Placeholder</p>
              <p className="text-xs text-muted-foreground/70 mt-1">[Replace with actual iframe embed code from Google Maps]</p>
              
              {/* Optional: Add a real map embed here later */}
              {/* <iframe src="..." width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0"></iframe> */}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}