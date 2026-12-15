"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "./MotionPrimitives";
import { ProjectMockup } from "./ProjectMockups";
import { GitHubIcon } from "./Icons";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Practical full-stack applications, predictive machine learning pipelines, encrypted CLI tools, and structured web interfaces."
          />

          <a
            href="https://github.com/ydvramsagar0045"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5500]/50 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4 text-[#FF5500]" />
            <span>github.com/ydvramsagar0045</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500]/55 hover:shadow-[0_0_45px_-14px_rgba(255,85,0,0.32)] sm:p-5"
            >
              {/* 16:9 Mockup Frame */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#262626] bg-[#0A0A0A]">
                <ProjectMockup variant={project.mockupVariant} />
              </div>

              {/* Card Metadata */}
              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-medium text-[#FF5500]">
                        {project.year}
                      </span>
                      <h3 className="mt-1 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF8547]">
                        {project.title}
                      </h3>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#262626] bg-[#0A0A0A] text-[#A1A1AA] transition-all duration-200 hover:border-[#FF5500]/60 hover:bg-[#FF5500]/10 hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#262626] bg-[#0A0A0A] px-3 py-1 text-xs font-medium text-[#A1A1AA] transition-colors group-hover:border-[#262626] group-hover:text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
