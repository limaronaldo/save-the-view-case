"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { QrCode, Ticket, CheckCircle, Sun, Users, Telescope, Camera } from "lucide-react";

export default function JourneySlide() {
  const preEventIcons = [QrCode, Ticket, CheckCircle, CheckCircle];
  const atEventIcons = [CheckCircle, Sun, Users, Telescope, Camera];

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
            Experiência Completa
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">
            {caseData.journey.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Pre-Event */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                <span className="text-gold-500 text-sm font-bold">1</span>
              </div>
              Pré-Evento
            </h3>
            <div className="space-y-4">
              {caseData.journey.preEvent.map((item, index) => {
                const Icon = preEventIcons[index];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                    className="flex items-start gap-3"
                  >
                    <Icon className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <p className="text-cream-100/80">{item}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* At Event */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                <span className="text-gold-500 text-sm font-bold">2</span>
              </div>
              No Evento
            </h3>
            <div className="space-y-4">
              {caseData.journey.atEvent.map((item, index) => {
                const Icon = atEventIcons[index];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    className="flex items-start gap-3"
                  >
                    <Icon className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <p className="text-cream-100/80">{item}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
