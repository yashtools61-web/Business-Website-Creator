import React from 'react';

const brands = [
  'Asian Paints',
  'Hettich',
  'Godrej',
  'Ebco',
  'Hafele',
  'Ozone',
  'Dorma',
  'Yale',
];

export default function BrandsSection() {
  return (
    <section id="brands" className="py-16 bg-white dark:bg-card border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center text-foreground">
          Trusted Brands We Stock
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden w-full group">
        {/* Shadow gradients for smooth edge fading */}
        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-white dark:from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-white dark:from-card to-transparent z-10 pointer-events-none" />

        <div className="animate-[marquee_30s_linear_infinite] flex whitespace-nowrap items-center group-hover:[animation-play-state:paused]">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="mx-8 md:mx-12 px-6 py-4 bg-muted/50 dark:bg-muted/20 border border-border rounded-lg text-lg md:text-xl font-heading font-bold text-foreground/80 hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-center min-w-[160px]"
            >
              {/* Placeholder for actual brand SVG logos */}
              {brand}
            </div>
          ))}
        </div>
      </div>
      <div className="text-center mt-8 text-muted-foreground text-sm font-medium">
        And many more premium brands...
      </div>
    </section>
  );
}