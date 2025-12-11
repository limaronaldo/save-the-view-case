"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { MapPin, Building2, Ruler, Calendar, Eye } from "lucide-react";

export default function DevelopmentSlide() {
  const dev = caseData.development;

  const specs = [
    { icon: MapPin, label: "Localização", value: dev.location },
    { icon: Building2, label: "Unidades", value: dev.units },
    { icon: Ruler, label: "Metragens", value: dev.sizes },
    { icon: Calendar, label: "Entrega", value: dev.delivery },
  ];

  return (
    <Slide variant="navy">
      <div className="grid grid-cols-1 lg:grid-cols-2 h-full w-full">
        {/* Image Section */}
        <div className="relative h-[40vh] lg:h-full w-full overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.builderservices.io/s/cdn/v1.0/i/m?url=https%3A%2F%2Fstorage.googleapis.com%2Fproduction-hostgator-brasil-v1-0-1%2F411%2F1963411%2FgL4qMPkZ%2Fe9f2073c5cc34ebe92e13dbff947e9bd&methods=resize%2C1000%2C5000')`,
            }}
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-navy-900/40 to-transparent lg:bg-gradient-to-l" />

          {/* Price Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 left-8 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 rounded-lg px-6 py-4"
          >
            <p className="text-sm text-cream-100/60 mb-1">Valor por m²</p>
            <p className="text-2xl font-serif text-gold-400">{dev.price}</p>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 py-8 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
              O Empreendimento
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
              {dev.name}
            </h2>
          </motion.div>

          {/* Differential Highlight */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-3 mb-8 bg-gold-500/10 border-l-4 border-gold-500 px-4 py-3"
          >
            <Eye className="w-5 h-5 text-gold-500" />
            <p className="text-cream-100/90">{dev.differential}</p>
          </motion.div>

          {/* Specs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                className="flex items-start gap-3"
              >
                <spec.icon className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-cream-100/50">{spec.label}</p>
                  <p className="text-cream-100">{spec.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Architecture Credits */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="border-t border-cream-100/10 pt-6 grid grid-cols-2 gap-4"
          >
            <div>
              <p className="text-sm text-cream-100/50 mb-1">Arquitetura</p>
              <p className="text-cream-100 font-medium">{dev.architecture}</p>
            </div>
            <div>
              <p className="text-sm text-cream-100/50 mb-1">Paisagismo</p>
              <p className="text-cream-100 font-medium">{dev.landscape}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
