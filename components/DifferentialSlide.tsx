"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Crown, Sparkles, Users, Handshake, CheckCircle } from "lucide-react";

const icons = {
  crown: Crown,
  sparkles: Sparkles,
  users: Users,
  handshake: Handshake,
  "check-circle": CheckCircle,
};

export default function DifferentialSlide() {
  const differential = caseData.differential;

  return (
    <Slide variant="gradient">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
            Por que a MBRAS?
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">
            {differential.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differential.reasons.slice(0, 3).map((reason, index) => {
            const Icon = icons[reason.icon as keyof typeof icons];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-6 hover:border-gold-500/30 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-serif text-cream-100 mb-3">
                  {reason.title}
                </h3>
                <p className="text-cream-100/60 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Last two cards centered */}
        <div className="flex justify-center gap-6 mt-6">
          {differential.reasons.slice(3).map((reason, index) => {
            const Icon = icons[reason.icon as keyof typeof icons];
            const actualIndex = index + 3;
            return (
              <motion.div
                key={actualIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: actualIndex * 0.1, duration: 0.8 }}
                className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-6 hover:border-gold-500/30 transition-all duration-500 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-serif text-cream-100 mb-3">
                  {reason.title}
                </h3>
                <p className="text-cream-100/60 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

function clsx(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
