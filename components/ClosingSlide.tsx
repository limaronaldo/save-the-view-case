"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";

export default function ClosingSlide() {
  const closing = caseData.closing;

  return (
    <Slide className="relative overflow-hidden">
      {/* Background with sunset/city image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2048&auto=format&fit=crop')`,
          filter: "grayscale(30%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/95 to-navy-900/80" />

      <div className="z-10 flex flex-col items-center text-center max-w-4xl px-6">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-tight mb-8"
        >
          {closing.headline}
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-xl text-cream-100/70 max-w-3xl mb-8 leading-relaxed"
        >
          {closing.subheadline}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-24 h-0.5 bg-gold-500 mb-10"
        />

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-gold-500 tracking-widest uppercase text-sm mb-12"
        >
          {closing.cta}
        </motion.p>

        {/* Partner Logos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex items-center gap-8 md:gap-12"
        >
          <img
            src="https://img.mbras.com.br/site/logos/mbras-logo-header-light.png"
            alt="MBRAS"
            className="h-10 md:h-14 w-auto object-contain opacity-80"
          />
          <span className="text-gold-500/50 text-2xl">×</span>
          <img
            src="/benx-logo.png"
            alt="Benx"
            className="h-8 md:h-12 w-auto object-contain brightness-0 invert opacity-80"
          />
          <span className="text-gold-500/50 text-2xl">×</span>
          <img
            src="/lamborghini-logo.png"
            alt="Lamborghini"
            className="h-8 md:h-12 w-auto object-contain brightness-0 invert opacity-80"
          />
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 text-cream-100/30 text-sm"
        >
          Case elaborado por MBRAS — Maio 2025
        </motion.p>
      </div>
    </Slide>
  );
}
