"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Mail, Users, TrendingUp, Building } from "lucide-react";

const icons = {
  mail: Mail,
  users: Users,
  "trending-up": TrendingUp,
  building: Building,
};

export default function ResultsSlide() {
  return (
    <Slide variant="navy">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-4">
            {caseData.results.title}
          </h2>
        </motion.div>

        {/* Main VGV Metric */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text">
            <p className="text-6xl md:text-9xl font-serif text-transparent font-bold">
              {caseData.results.mainMetric.value}
            </p>
          </div>
          <p className="text-xl md:text-2xl text-cream-100/60 mt-4 tracking-widest uppercase">
            {caseData.results.mainMetric.label}
          </p>
        </motion.div>

        {/* Supporting Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {caseData.results.metrics.map((metric, index) => {
            const Icon = icons[metric.icon as keyof typeof icons];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <p className="text-2xl md:text-3xl font-serif text-cream-100 mb-1">
                  {metric.value}
                </p>
                <p className="text-sm text-cream-100/50">
                  {metric.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}
