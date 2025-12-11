"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";

export default function ExecutiveSummarySlide() {
  return (
    <Slide variant="gradient">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-4xl"
        >
          <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
            Overview
          </span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            {caseData.executive.title}
          </h2>
          <p className="text-lg md:text-xl text-cream-100/70 leading-relaxed">
            {caseData.executive.description}
          </p>
        </motion.div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {caseData.executive.metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-lg p-6 text-center"
            >
              <p className="text-3xl md:text-5xl font-serif text-gold-400 mb-2">
                {metric.value}
              </p>
              <p className="text-sm text-cream-100/60 tracking-wide">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
