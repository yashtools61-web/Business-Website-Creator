import React from 'react';
import { motion } from 'framer-motion';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    id: "item-1",
    question: "Do you supply bulk orders for contractors?",
    // PLACEHOLDER
    answer: "Yes, we handle bulk supply orders for contractors, builders, and large-scale renovations. We can arrange specialized pricing and scheduled deliveries for large quantities of building materials and hardware."
  },
  {
    id: "item-2",
    question: "Do you provide special pricing for contractors?",
    // PLACEHOLDER
    answer: "We offer competitive trade pricing for registered contractors and regular business accounts. Please speak to our store manager during your visit to discuss setting up a trade account."
  },
  {
    id: "item-3",
    question: "Do you offer local delivery in Nana Chiloda?",
    // PLACEHOLDER
    answer: "Yes, we provide local delivery services for bulk orders and large items within Nana Chiloda and surrounding areas of Ahmedabad. Delivery terms vary based on order size."
  },
  {
    id: "item-4",
    question: "Which brands of hardware do you stock?",
    answer: "We are authorized dealers for premium brands including Asian Paints, Hettich, Hafele, Godrej, Ebco, Ozone, Dorma, Yale, and many more industry-leading manufacturers."
  },
  {
    id: "item-5",
    question: "Do you have a physical showroom I can visit?",
    // PLACEHOLDER LOCATION
    answer: "Yes! Our modern, fully-stocked showroom is located near Royal Arcade in Nana Chiloda, Ahmedabad. You can view, touch, and compare our premium hardware collections in person."
  },
  {
    id: "item-6",
    question: "Can I get a product consultation before purchasing?",
    // PLACEHOLDER
    answer: "Absolutely. Our expert staff is always available to help you choose the right fittings, explain technical specifications, and ensure compatibility for your specific project needs."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-[42px] font-heading font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Quick answers to common questions about our products and services.
            </p>
          </motion.div>

          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, idx) => (
              <Accordion.Item 
                key={faq.id} 
                value={faq.id}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm data-[state=open]:ring-1 data-[state=open]:ring-primary/20"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-foreground hover:text-primary transition-colors group">
                    <span className="pr-4">{faq.question}</span>
                    <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-transform duration-300 ease-in-out group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-muted-foreground text-base data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2">
                  <div className="px-6 pb-5 pt-0 leading-relaxed border-t border-border/50 mt-2">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}