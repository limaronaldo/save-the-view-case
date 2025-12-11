"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { UtensilsCrossed, Music, Gem } from "lucide-react";

export default function ExperienceSlide() {
  const experience = caseData.experience;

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
            Sensações
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">
            {experience.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Gastronomy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8 hover:border-gold-500/30 transition-colors duration-500"
          >
            <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
              <UtensilsCrossed className="w-7 h-7 text-gold-500" />
            </div>
            <h3 className="text-2xl font-serif text-cream-100 mb-4">
              Gastronomia
            </h3>
            <ul className="space-y-3">
              {experience.gastronomy.map((item, index) => (
                <li key={index} className="text-cream-100/70 flex items-start gap-2">
                  <span className="text-gold-500 mt-1.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Music */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8 hover:border-gold-500/30 transition-colors duration-500"
          >
            <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
              <Music className="w-7 h-7 text-gold-500" />
            </div>
            <h3 className="text-2xl font-serif text-cream-100 mb-4">
              Música
            </h3>
            <p className="text-cream-100/70 mb-4">
              {experience.music.description}
            </p>
            <div className="border-t border-cream-100/10 pt-4 mt-4">
              <p className="text-sm text-cream-100/50 mb-2">DJs</p>
              <div className="flex flex-wrap gap-2">
                {experience.music.djs.map((dj, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gold-500/10 rounded-full text-gold-400 text-sm"
                  >
                    {dj}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Luxury Elements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8 hover:border-gold-500/30 transition-colors duration-500"
          >
            <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
              <Gem className="w-7 h-7 text-gold-500" />
            </div>
            <h3 className="text-2xl font-serif text-cream-100 mb-4">
              Elementos de Luxo
            </h3>
            <ul className="space-y-3">
              {experience.luxury.map((item, index) => (
                <li key={index} className="text-cream-100/70 flex items-start gap-2">
                  <span className="text-gold-500 mt-1.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
