import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Wrench, Grid, Key, Droplet, Zap, AlignJustify, Lock } from 'lucide-react';

import doorHardwareImg from '@assets/generated_images/door-hardware.jpg';
import locksImg from '@assets/generated_images/locks.jpg';
import kitchenImg from '@assets/generated_images/kitchen.jpg';
import bathroomImg from '@assets/generated_images/bathroom.jpg';
import toolsImg from '@assets/generated_images/tools.jpg';
import fastenersImg from '@assets/generated_images/fasteners.jpg';
import plywoodImg from '@assets/generated_images/plywood.jpg';
import cabinetImg from '@assets/generated_images/cabinet.jpg';

const categories = [
  {
    title: 'Door Hardware',
    desc: 'Handles, hinges, stoppers, and premium fittings for all door types.',
    icon: <Lock className="w-6 h-6" />,
    img: doorHardwareImg,
  },
  {
    title: 'Locks & Security',
    desc: 'Deadbolts, padlocks, and advanced security solutions.',
    icon: <Key className="w-6 h-6" />,
    img: locksImg,
  },
  {
    title: 'Kitchen Hardware',
    desc: 'Cabinet pulls, organizers, and modern kitchen accessories.',
    icon: <Grid className="w-6 h-6" />,
    img: kitchenImg,
  },
  {
    title: 'Bathroom Fittings',
    desc: 'Fixtures, towel bars, and modern bathroom accessories.',
    icon: <Droplet className="w-6 h-6" />,
    img: bathroomImg,
  },
  {
    title: 'Power & Hand Tools',
    desc: 'Professional grade drills, saws, and manual hand tools.',
    icon: <Zap className="w-6 h-6" />,
    img: toolsImg,
  },
  {
    title: 'Fasteners & Fixings',
    desc: 'Screws, bolts, nuts, and anchors for every project.',
    icon: <Wrench className="w-6 h-6" />,
    img: fastenersImg,
  },
  {
    title: 'Plywood & Board',
    desc: 'Hardware accessories specialized for wood and board construction.',
    icon: <AlignJustify className="w-6 h-6" />,
    img: plywoodImg,
  },
  {
    title: 'Cabinet Accessories',
    desc: 'Drawer slides, runners, channels, and premium cabinet hardware.',
    icon: <Shield className="w-6 h-6" />,
    img: cabinetImg,
  },
];

export default function ProductCategories() {
  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-4"
          >
            Our Product Range
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            We stock a comprehensive range of premium hardware from trusted brands for every building and renovation need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-secondary transition-colors duration-300 z-20" />
              
              <div className="aspect-[4/3] w-full overflow-hidden bg-muted relative">
                <img
                  src={cat.img}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60" />
              </div>
              
              <div className="p-6 relative z-10 bg-card">
                <div className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  {cat.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}