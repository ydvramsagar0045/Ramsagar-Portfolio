"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface FadeUpProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.55,
  yOffset = 22,
  className = "",
  ...rest
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignmentClass =
    align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";

  return (
    <FadeUp className={alignmentClass}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-3.5 py-1 text-xs font-medium tracking-wide text-[#A1A1AA] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
        <span className="uppercase">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      )}
    </FadeUp>
  );
}
