"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSlide() {
  return (
    <Slide variant="navy">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
            Feedback
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">
            Depoimentos
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseData.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8 relative"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
                  <Quote className="w-4 h-4 text-navy-900" />
                </div>
              </div>

              <p className="text-cream-100/80 leading-relaxed mb-6 italic text-lg">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-cream-100/10 pt-4">
                <p className="text-gold-400 text-sm font-medium">
                  {testimonial.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
