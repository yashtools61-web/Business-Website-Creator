import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';

// TODO: Replace these placeholders with real verified Google Reviews before launch.
const placeholderReviews = [
  {
    name: "Ramesh Patel",
    date: "2 months ago",
    text: "Excellent hardware store in Nana Chiloda area. They have a huge variety of branded products and the owner is very knowledgeable. Highly recommended for home renovation items.",
    rating: 5,
  },
  {
    name: "Amit Sharma",
    date: "1 month ago",
    text: "Very well organized showroom. Unlike other dusty hardware shops, this place is clean and you can easily browse through premium handles and fittings. Good pricing too.",
    rating: 5,
  },
  {
    name: "Vikram Singh (Contractor)",
    date: "3 weeks ago",
    text: "I regularly buy bulk materials for my sites from Shreeji. Reliable service, timely delivery, and they always maintain good stock of fast-moving items.",
    rating: 5,
  }
];

export default function ReviewsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-4"
            >
              What Our Customers Say
            </motion.h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Read what local homeowners and contractors have to say about our service.
            </p>
          </div>
          
          <a
            href="https://maps.google.com" // TODO: Add real Google Maps Review Link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white dark:bg-card border border-border hover:bg-muted text-foreground px-5 py-2.5 rounded-md text-sm font-semibold transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Leave a Review
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {placeholderReviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="absolute top-6 right-6">
                <FcGoogle className="w-6 h-6" />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 line-clamp-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Placeholder Warning Note for Devs */}
        {process.env.NODE_ENV !== 'production' && (
          <div className="mt-8 p-3 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-md text-xs font-mono text-center">
            Note: Reviews above are placeholders. Replace with real Google Reviews before production launch.
          </div>
        )}
      </div>
    </section>
  );
}