"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Terminal, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Ambient Orange-Peach Glow + Subtle Dot Grid */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[340px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.22)_0%,rgba(255,133,71,0.08)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Top Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#262626] bg-[#141414]/90 px-4 py-1.5 text-xs font-medium text-[#A1A1AA] shadow-[0_0_30px_-10px_rgba(255,85,0,0.25)] sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          </span>
          <span className="text-white/90">
            Open to Data Analytics &amp; Software Internships
          </span>
        </motion.div>

        {/* Centerpiece: 3D Developer Avatar Placeholder with Orange Ambient Backlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 mb-8"
        >
          {/* Ambient Orange Backlight Glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.25rem] bg-[radial-gradient(circle,rgba(255,85,0,0.48)_0%,rgba(255,133,71,0.16)_52%,transparent_76%)] blur-2xl"
          />

          <motion.div
            whileHover={{ y: -4, rotateX: 3, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[2rem] border border-[#FF5500]/40 bg-gradient-to-b from-[#1D1612] via-[#141414] to-[#0E0E0E] p-1 shadow-[0_20px_50px_-12px_rgba(255,85,0,0.38)] sm:h-44 sm:w-44"
          >
            {/* Inner Rim Light */}
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.7rem] border border-white/[0.07] bg-[#121212]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,85,0,0.28),transparent_65%)]" />

              {/* Stylized 3D Developer Avatar Artwork */}
              <svg
                viewBox="0 0 160 160"
                className="relative z-10 h-28 w-28 sm:h-32 sm:w-32 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
                role="img"
                aria-label="3D Developer Avatar Placeholder for Ramsagar Yadav"
              >
                <defs>
                  <linearGradient id="avatarSkin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F5C9A8" />
                    <stop offset="100%" stopColor="#DDA47E" />
                  </linearGradient>
                  <linearGradient id="avatarHoodie" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#262626" />
                    <stop offset="60%" stopColor="#171717" />
                    <stop offset="100%" stopColor="#0F0F0F" />
                  </linearGradient>
                  <linearGradient id="orangeRim" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF7A33" />
                    <stop offset="100%" stopColor="#FF5500" />
                  </linearGradient>
                </defs>

                {/* Subtle Backlight Halo Ring */}
                <circle
                  cx="80"
                  cy="74"
                  r="54"
                  fill="none"
                  stroke="url(#orangeRim)"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="6 5"
                />

                {/* Shoulders / Hoodie */}
                <path
                  d="M28 148 C30 116, 52 104, 80 104 C108 104, 130 116, 132 148 Z"
                  fill="url(#avatarHoodie)"
                  stroke="#333333"
                  strokeWidth="1.5"
                />
                {/* Orange Hoodie Drawstrings / Accent */}
                <path
                  d="M64 106 L80 120 L96 106"
                  fill="none"
                  stroke="#FF5500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Neck */}
                <rect x="70" y="90" width="20" height="18" rx="8" fill="#D59A73" />

                {/* Head */}
                <rect
                  x="52"
                  y="40"
                  width="56"
                  height="58"
                  rx="26"
                  fill="url(#avatarSkin)"
                />

                {/* Stylized Hair */}
                <path
                  d="M49 64 C48 40, 64 30, 82 31 C102 32, 113 44, 111 64 C104 52, 92 47, 78 48 C65 49, 56 54, 49 64 Z"
                  fill="#18181B"
                />

                {/* Modern Dev Glasses */}
                <rect
                  x="58"
                  y="62"
                  width="19"
                  height="13"
                  rx="4"
                  fill="#0A0A0A"
                  fillOpacity="0.65"
                  stroke="#FF5500"
                  strokeWidth="1.75"
                />
                <rect
                  x="83"
                  y="62"
                  width="19"
                  height="13"
                  rx="4"
                  fill="#0A0A0A"
                  fillOpacity="0.65"
                  stroke="#FF5500"
                  strokeWidth="1.75"
                />
                <line
                  x1="77"
                  y1="68"
                  x2="83"
                  y2="68"
                  stroke="#FF5500"
                  strokeWidth="1.75"
                />
                {/* Screen Reflection Glint on Glasses */}
                <line
                  x1="62"
                  y1="65"
                  x2="66"
                  y2="71"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="87"
                  y1="65"
                  x2="91"
                  y2="71"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Confident Smile */}
                <path
                  d="M72 83 Q80 88 88 83"
                  fill="none"
                  stroke="#7C4A32"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Laptop / Code Glow at bottom */}
                <rect
                  x="46"
                  y="124"
                  width="68"
                  height="26"
                  rx="6"
                  fill="#1F1F23"
                  stroke="#FF5500"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
                <circle cx="80" cy="137" r="3" fill="#FF5500" />
              </svg>
            </div>
          </motion.div>

          {/* Floating Mini Pill */}
          <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#262626] bg-[#141414] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] shadow-lg">
            <Terminal className="h-3 w-3 text-[#FF5500]" />
            <span>3D Avatar • Lucknow, India</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-white via-white to-[#FF8547] bg-clip-text text-transparent">
            Ramsagar Yadav
          </span>{" "}
          <span className="text-[#FF5500]">—</span> Python Developer &amp;
          Aspiring Data Analyst
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
        >
          B.Tech CSE (3rd Year) student building real-world web applications,
          machine learning models, and automated Python systems.
        </motion.p>

        {/* Dual CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center"
        >
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5500] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(255,85,0,0.65)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#ff6a1f] hover:shadow-[0_12px_36px_-6px_rgba(255,85,0,0.75)] sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            <span>Get in Touch</span>
          </a>

          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:bg-[#1a1a1a] sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-[#FF5500]" />
            <span>Explore Projects</span>
            <ArrowDownRight className="h-4 w-4 text-[#A1A1AA]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
