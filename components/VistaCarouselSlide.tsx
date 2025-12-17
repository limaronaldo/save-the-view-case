"use client";

import Slide from "./Slide";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { useState } from "react";

export default function VistaCarouselSlide() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const images = [
        {
            src: "/vista.jpg",
            title: "Vista Permanente para o Jardim Europa",
            description: "A vista mais icônica de São Paulo, preservada para sempre",
        },
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <Slide variant="navy">
            <div className="relative h-full w-full flex flex-col">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute top-8 left-8 right-8 z-10 text-center"
                >
                    <div className="flex items-center justify-center gap-3 mb-2">
                        <Eye className="w-6 h-6 text-gold-500" />
                        <span className="text-gold-500 text-sm tracking-widest uppercase">
                            A Vista
                        </span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-serif">
                        Desfrute do melhor
                    </h2>
                </motion.div>

                {/* Carousel Container */}
                <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 flex items-center justify-center p-8 md:p-16"
                        >
                            <div className="relative w-full h-full max-w-6xl max-h-[70vh] rounded-lg overflow-hidden shadow-2xl">
                                {/* Image */}
                                <img
                                    src={images[currentIndex].src}
                                    alt={images[currentIndex].title}
                                    className="w-full h-full object-cover"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />

                                {/* Image Info */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.6 }}
                                    className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-center"
                                >
                                    <h3 className="text-2xl md:text-3xl font-serif mb-2 text-cream-100">
                                        {images[currentIndex].title}
                                    </h3>
                                    <p className="text-cream-100/70 text-sm md:text-base">
                                        {images[currentIndex].description}
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons - Only show if more than 1 image */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={prevSlide}
                                className="absolute left-4 md:left-8 z-20 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 rounded-full p-3 hover:bg-navy-800/80 transition-colors"
                                aria-label="Previous image"
                            >
                                <ChevronLeft className="w-6 h-6 text-gold-500" />
                            </button>

                            <button
                                onClick={nextSlide}
                                className="absolute right-4 md:right-8 z-20 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 rounded-full p-3 hover:bg-navy-800/80 transition-colors"
                                aria-label="Next image"
                            >
                                <ChevronRight className="w-6 h-6 text-gold-500" />
                            </button>
                        </>
                    )}
                </div>

                {/* Dots Indicator - Only show if more than 1 image */}
                {images.length > 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10"
                    >
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                    ? "bg-gold-500 w-8"
                                    : "bg-cream-100/30 hover:bg-cream-100/50"
                                    }`}
                                aria-label={`Go to image ${index + 1}`}
                            />
                        ))}
                    </motion.div>
                )}
            </div>
        </Slide>
    );
}
