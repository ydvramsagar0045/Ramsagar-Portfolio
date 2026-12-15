"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Terminal,
  Database,
  GitBranch,
  BarChart3,
  Cpu,
  Table2,
  Binary,
  FileCode2,
  Check,
} from "lucide-react";
import { TECH_STACK_BAR, SERVICES, type ServiceCard } from "@/data/portfolio";
import { SectionHeader, FadeUp } from "./MotionPrimitives";

const TECH_ICONS: Record<string, typeof Code2> = {
  Python: Code2,
  "SQL & MySQL": Database,
  "Data Analytics": BarChart3,
  "Scikit-Learn": Cpu,
  Excel: Table2,
  DSA: Binary,
  "HTML/CSS/JS": FileCode2,
  "Git & GitHub": GitBranch,
};

function ServiceIcon({ name }: { name: ServiceCard["iconName"] }) {
  if (name === "analytics")
    return <BarChart3 className="h-5 w-5 text-[#FF5500]" />;
  if (name === "terminal")
    return <Terminal className="h-5 w-5 text-[#FF5500]" />;
  return <Globe className="h-5 w-5 text-[#FF5500]" />;
}

export function SkillsBento() {
  return (
    <section id="skills" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills &amp; Services"
          description="Combining data analytics, machine learning pipelines, Python automation, and responsive web engineering."
        />

        {/* Horizontal Tech Stack Icon Bar */}
        <FadeUp delay={0.08} className="mt-10">
          <div className="rounded-2xl border border-[#262626] bg-[#141414] p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-between">
              {TECH_STACK_BAR.map((badge) => {
                const Icon = TECH_ICONS[badge.name] ?? Code2;
                return (
                  <div
                    key={badge.name}
                    className="group flex items-center gap-2.5 rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5500]/50"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5500]/10 text-[#FF5500] transition-colors group-hover:bg-[#FF5500] group-hover:text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-semibold text-white sm:text-sm">
                      {badge.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeUp>

        {/* 3-Card Core Capabilities Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:shadow-[0_0_38px_-14px_rgba(255,85,0,0.3)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/10">
                  <ServiceIcon name={service.iconName} />
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-[#262626] pt-4">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-[#A1A1AA]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
