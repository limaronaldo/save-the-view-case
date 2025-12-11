"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";

export default function PartnersSlide() {
  return (
    <Slide variant="navy">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
            Parcerias Estratégicas
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Marcas que Compartilham Excelência
          </h2>
          <p className="text-lg text-cream-100/60 max-w-2xl mx-auto">
            O evento reuniu marcas que compartilham o mesmo posicionamento de exclusividade
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {caseData.partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="h-20 md:h-24 flex items-center justify-center mb-4 p-4 rounded-xl bg-cream-100/5 border border-cream-100/10 group-hover:border-gold-500/30 transition-colors duration-500 w-full">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 md:max-h-16 w-auto object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-lg font-serif text-cream-100 mb-1">
                {partner.name}
              </h3>
              <p className="text-sm text-cream-100/50">
                {partner.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
