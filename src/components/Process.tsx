"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/portfolio";
import { SectionHeader } from "./MotionPrimitives";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Workflow"
          title="How I Work"
          description="A structured three-step workflow for turning raw data and requirements into tested, maintainable code."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:shadow-[0_0_38px_-14px_rgba(255,85,0,0.28)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 items-center justify-center rounded-xl bg-[#FF5500] px-3.5 font-mono text-sm font-bold text-white shadow-[0_0_24px_-4px_rgba(255,85,0,0.6)]">
                    {item.step}
                  </span>
                  <span className="font-mono text-xs text-[#A1A1AA]/60">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 h-1 w-12 rounded-full bg-[#262626] transition-all duration-300 group-hover:w-24 group-hover:bg-[#FF5500]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
