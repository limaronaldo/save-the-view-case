"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { clsx } from "clsx";

export default function ROISlide() {
  const roi = caseData.roi;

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
            Retorno sobre Investimento
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">
            {roi.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* ROI Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6">
              Investimento vs. Retorno
            </h3>
            {roi.metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                className="flex justify-between items-center py-4 border-b border-cream-100/10"
              >
                <span className="text-cream-100/70">{metric.label}</span>
                <span className="text-xl font-serif text-cream-100 font-medium">
                  {metric.value}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-6 md:p-8"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6">
              Comparativo com Marketing Tradicional
            </h3>

            {/* Header */}
            <div className="grid grid-cols-3 gap-4 pb-4 border-b border-cream-100/20 mb-4">
              <span className="text-sm text-cream-100/50 font-medium">Canal</span>
              <span className="text-sm text-cream-100/50 font-medium text-center">CPL</span>
              <span className="text-sm text-cream-100/50 font-medium text-right">Conversão</span>
            </div>

            {/* Rows */}
            {roi.comparison.map((row, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                className={clsx(
                  "grid grid-cols-3 gap-4 py-3 rounded-lg",
                  row.highlight && "bg-gold-500/10 px-3 -mx-3"
                )}
              >
                <span className={clsx(
                  "text-sm",
                  row.highlight ? "text-gold-400 font-medium" : "text-cream-100/70"
                )}>
                  {row.channel}
                </span>
                <span className={clsx(
                  "text-sm text-center",
                  row.highlight ? "text-gold-400" : "text-cream-100"
                )}>
                  {row.costPerLead}
                </span>
                <span className={clsx(
                  "text-sm text-right",
                  row.highlight ? "text-gold-400 font-bold" : "text-cream-100"
                )}>
                  {row.conversion}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
