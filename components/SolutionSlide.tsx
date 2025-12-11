"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Heart, Sparkles, Building2 } from "lucide-react";

const icons = {
  heart: Heart,
  sparkles: Sparkles,
  "building-2": Building2,
};

export default function SolutionSlide() {
  return (
    <Slide variant="gradient">
      {/* Decorative sunset gradient overlay */}
      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-sunset-orange/10 via-sunset-pink/5 to-transparent" />

      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
            A Estratégia
          </span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            {caseData.solution.title}
          </h2>
          <p className="text-lg md:text-xl text-cream-100/70 leading-relaxed mb-6">
            {caseData.solution.concept}
          </p>
          <p className="text-xl md:text-2xl text-gold-400 italic font-serif">
            "{caseData.solution.emotionalHook}"
          </p>
        </motion.div>

        {/* Three Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {caseData.solution.dimensions.map((dimension, index) => {
            const Icon = icons[dimension.icon as keyof typeof icons];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.15, duration: 0.8 }}
                className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8 text-center hover:border-gold-500/30 transition-colors duration-500"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-2xl font-serif text-cream-100 mb-4">
                  {dimension.title}
                </h3>
                <p className="text-cream-100/60 leading-relaxed">
                  {dimension.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}
