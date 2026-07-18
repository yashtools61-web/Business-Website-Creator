import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

import gal1 from '@assets/generated_images/gallery-1.jpg';
import gal2 from '@assets/generated_images/gallery-2.jpg';
import gal3 from '@assets/generated_images/gallery-3.jpg';
import gal4 from '@assets/generated_images/gallery-4.jpg';
import gal5 from '@assets/generated_images/gallery-5.jpg';
import gal6 from '@assets/generated_images/gallery-6.jpg';
import gal7 from '@assets/generated_images/gallery-7.jpg';
import gal8 from '@assets/generated_images/gallery-8.jpg';
import gal9 from '@assets/generated_images/gallery-9.jpg';

const images = [
  { src: gal1, alt: "Modern hardware store interior" },
  { src: gal2, alt: "Hardware store product display" },
  { src: gal3, alt: "Premium door handles" },
  { src: gal4, alt: "Organized fasteners wall" },
  { src: gal5, alt: "Kitchen hardware display" },
  { src: gal6, alt: "Professional staff" },
  { src: gal7, alt: "Bathroom fittings" },
  { src: gal8, alt: "Power tools display" },
  { src: gal9, alt: "Store exterior facade" },
];

export default function GallerySection() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-4"
          >
            Our Showroom & Products
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            Take a look inside our modern facility in Nana Chiloda. A clean, organized space to find exactly what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`group relative overflow-hidden rounded-xl bg-muted cursor-pointer aspect-square ${
                i === 0 || i === 4 || i === 8 ? 'md:aspect-[4/5]' : 'md:aspect-square'
              }`}
              onClick={() => setSelectedImg(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn className="text-white w-10 h-10 drop-shadow-md" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImg(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-black/50 p-2 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImg(null);
              }}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImg}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}