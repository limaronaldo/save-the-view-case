"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx } from "clsx";

interface SlideProps {
  children: ReactNode;
  className?: string;
  variant?: "dark" | "light" | "navy" | "gradient";
}

export default function Slide({ children, className, variant = "navy" }: SlideProps) {
  const variantStyles = {
    dark: "bg-dark-900 text-cream-100",
    light: "bg-cream-100 text-navy-900",
    navy: "bg-navy-900 text-cream-100",
    gradient: "bg-gradient-to-b from-navy-800 to-navy-900 text-cream-100",
  };

  return (
    <motion.div
      className={clsx(
        "w-full min-h-screen lg:h-screen flex flex-col justify-center items-center relative snap-start py-12 lg:py-0 lg:overflow-hidden",
        variantStyles[variant],
        className
      )}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
