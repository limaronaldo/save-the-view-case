"use client";

import Slide from "./Slide";
import { caseData } from "./data";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

export default function EventSlide() {
  const event = caseData.event;

  return (
    <Slide variant="gradient">
      {/* Background with sunset image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1502899576159-f224dc2349fa?q=80&w=2048&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/90 to-navy-800/70" />

      <div className="container mx-auto px-6 py-0 md:py-12 h-full flex flex-col justify-center z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Event Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase mb-4 block">
              O Evento
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Uma Noite Inesquecível
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-cream-100/50">Data</p>
                  <p className="text-lg text-cream-100">{event.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-cream-100/50">Horário</p>
                  <p className="text-lg text-cream-100">{event.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-cream-100/50">Local</p>
                  <p className="text-lg text-cream-100">{event.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Schedule */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-navy-800/50 backdrop-blur-sm border border-cream-100/10 rounded-xl p-8"
          >
            <h3 className="text-2xl font-serif text-gold-400 mb-6">
              Cronograma
            </h3>
            <div className="space-y-4">
              {caseData.schedule.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.6 }}
                  className="flex gap-4 items-start pb-4 border-b border-cream-100/5 last:border-0 last:pb-0"
                >
                  <span className="text-gold-500 font-mono text-sm shrink-0 w-28">
                    {item.time}
                  </span>
                  <span className="text-cream-100/80">
                    {item.activity}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
