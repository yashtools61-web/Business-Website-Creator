import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Users, Package, Clock, ShieldCheck } from 'lucide-react';
import aboutImg from '@assets/generated_images/about.jpg';

export default function AboutSection() {
  const features = [
    {
      icon: <Tag className="w-5 h-5 text-secondary" />,
      title: "Competitive Pricing",
      desc: "Fair, transparent pricing for both retail and wholesale.",
    },
    {
      icon: <Users className="w-5 h-5 text-secondary" />,
      title: "Trusted Local Store",
      desc: "Deep roots in Nana Chiloda with years of trust.",
    },
    {
      icon: <Package className="w-5 h-5 text-secondary" />,
      title: "Wide Product Range",
      desc: "Everything from basic nails to premium architectural hardware.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-secondary" />,
      title: "Helpful Staff",
      desc: "Expert guidance to find the exact part you need.",
    },
    {
      icon: <Clock className="w-5 h-5 text-secondary" />,
      title: "Fast Availability",
      desc: "High stock levels so you never wait for standard items.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-6">
              About Shreeji Hardware
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg mb-10 leading-relaxed">
              {/* PLACEHOLDER: Update with exact store history and background */}
              <p>
                Located near Royal Arcade in Nana Chiloda, Shreeji Hardware has built a reputation as the go-to destination for high-quality hardware and building materials. We understand that whether you're a homeowner tackling a DIY project or a contractor managing a large site, the right hardware makes all the difference.
              </p>
              <p>
                Our modern showroom is designed for professionals and individuals alike. We skip the clutter and confusion of traditional hardware stores, offering an organized, well-lit environment where you can touch, feel, and compare premium products from world-leading brands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-lg bg-card border border-border shadow-sm">
                  <div className="flex-shrink-0 mt-1">{feat.icon}</div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{feat.title}</h4>
                    <p className="text-sm text-muted-foreground">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden relative shadow-xl">
              <img 
                src={aboutImg} 
                alt="Inside Shreeji Hardware Showroom" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Decorative elements */}
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10" />
            </div>
            
            <div className="absolute -bottom-8 -left-8 md:bottom-8 md:-left-12 bg-white dark:bg-card p-6 rounded-xl shadow-lg border border-border max-w-[240px]">
              <div className="text-4xl font-heading font-bold text-primary mb-2">100%</div>
              <p className="text-sm font-medium text-muted-foreground">Commitment to Quality & Service in Nana Chiloda</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}