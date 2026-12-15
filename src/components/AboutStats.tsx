"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap } from "lucide-react";
import { ABOUT_STATS, LOCATION } from "@/data/portfolio";

export function AboutStats() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#141414] p-6 sm:p-10 lg:p-12"
        >
          {/* Subtle Orange-Peach Ambient Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.18)_0%,transparent_70%)] blur-2xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Bio */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0A0A0A] px-3.5 py-1 text-xs font-medium text-[#A1A1AA]">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF5500]" />
                <span>About &amp; Background</span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Turning data &amp; logic into practical software.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                B.Tech CSE 3rd-Year student from Lucknow passionate about Data
                Analytics, Python, DSA, and building real-world software
                solutions.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/10 px-4 py-2 text-xs font-medium text-[#FF8547]">
                <MapPin className="h-4 w-4 text-[#FF5500]" />
                <span>B.Tech CSE (3rd Year) • {LOCATION}</span>
              </div>
            </div>

            {/* Right: 3 Bold Metric Boxes */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
              {ABOUT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-[#262626] bg-[#0A0A0A] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50"
                >
                  <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {stat.value.endsWith("+") ? (
                      <>
                        {stat.value.slice(0, -1)}
                        <span className="text-[#FF5500]">+</span>
                      </>
                    ) : (
                      <span className="bg-gradient-to-r from-white to-[#FF8547] bg-clip-text text-transparent">
                        {stat.value}
                      </span>
                    )}
                  </span>
                  <span className="mt-4 text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
