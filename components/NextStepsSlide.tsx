"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function NextStepsSlide() {
  const nextSteps = caseData.nextSteps;

  return (
    <Slide variant="gradient">
      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Title and CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
              Oportunidade
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              {nextSteps.title}
            </h2>
            <p className="text-xl text-cream-100/70 mb-8">
              {nextSteps.subtitle}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 px-8 py-4 rounded-lg font-medium hover:from-gold-500 hover:to-gold-700 transition-all duration-300 cursor-pointer group"
            >
              <a href="https://www.mbras.com.br/" className="text-navy-900 no-underline">Fale com a MBRAS</a>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </motion.div>

          {/* Right: Services List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8"
          >
            <h3 className="text-xl font-serif text-gold-400 mb-6">
              O que oferecemos
            </h3>
            <div className="space-y-4">
              {nextSteps.services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.6 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <p className="text-cream-100/80">{service}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
