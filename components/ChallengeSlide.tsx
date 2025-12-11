"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Target } from "lucide-react";

export default function ChallengeSlide() {
  return (
    <Slide variant="gradient">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Challenge Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
              O Contexto
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              {caseData.challenge.title}
            </h2>
            <p className="text-lg md:text-xl text-cream-100/70 leading-relaxed">
              {caseData.challenge.description}
            </p>
          </motion.div>

          {/* Right: Needs List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6">
              A Benx Incorporadora + MBRAS precisava:
            </h3>
            <div className="space-y-4">
              {caseData.challenge.needs.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Target className="w-4 h-4 text-gold-500" />
                  </div>
                  <p className="text-cream-100/80 leading-relaxed">
                    {need}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
