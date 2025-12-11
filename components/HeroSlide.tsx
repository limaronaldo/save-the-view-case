"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";

export default function HeroSlide() {
  return (
    <Slide className="relative overflow-hidden">
      {/* Background sunset gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sunset-orange/20 via-sunset-pink/10 to-navy-900" />

      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2048&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-transparent" />

      <div className="z-10 flex flex-col items-center text-center max-w-5xl px-6">
        {/* Partner logos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex items-center gap-6 md:gap-10 mb-12"
        >
          <img
            src="https://img.mbras.com.br/site/logos/mbras-logo-header-light.png"
            alt="MBRAS"
            className="h-8 md:h-12 object-contain opacity-80"
          />
          <div className="h-8 w-[1px] bg-gold-500/50" />
          <span className="text-cream-100/60 text-sm md:text-base tracking-widest uppercase">
            Case de Sucesso
          </span>
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light tracking-wide text-cream-100">
            {caseData.hero.title}
          </h1>
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-gold-500 tracking-widest uppercase mb-8"
        >
          {caseData.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-24 h-0.5 bg-gold-500 mb-8"
        />

        {/* Highlight metric */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="bg-navy-800/50 backdrop-blur-sm border border-gold-500/30 rounded-lg px-8 py-6"
        >
          <p className="text-sm text-cream-100/60 tracking-widest uppercase mb-2">
            Resultado em VGV
          </p>
          <p className="text-4xl md:text-5xl font-serif text-gold-400 font-medium">
            {caseData.hero.highlight}
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-cream-100/40"
          >
            <span className="text-xs tracking-widest uppercase">Rolar para baixo</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </Slide>
  );
}
