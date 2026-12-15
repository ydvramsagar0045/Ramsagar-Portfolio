"use client";

import {
  ShieldCheck,
  Lock,
  TrendingUp,
  BarChart3,
  Activity,
  HeartPulse,
  ClipboardList,
  Workflow,
  Terminal,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectMockup({
  variant,
}: {
  variant: ProjectItem["mockupVariant"];
}) {
  if (variant === "school") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#191412] via-[#101010] to-[#0B0B0B] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#FF5500]/20 blur-2xl" />

        {/* Browser Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]/70" />
            <span className="ml-2 rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
              school-erp/modules
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
            <Workflow className="h-2.5 w-2.5" />
            Automated
          </span>
        </div>

        {/* 5 Modules Grid */}
        <div className="my-auto grid grid-cols-3 gap-2 pt-3">
          {[
            { label: "Admissions", stat: "142 New" },
            { label: "Fees", stat: "96% Paid" },
            { label: "Attendance", stat: "94.2%" },
            { label: "Results", stat: "Term II" },
            { label: "Notice Board", stat: "4 Active" },
          ].map((mod) => (
            <div
              key={mod.label}
              className="rounded-xl border border-[#262626] bg-[#141414]/90 p-2.5"
            >
              <p className="text-[10px] text-[#A1A1AA]">{mod.label}</p>
              <p className="mt-0.5 text-xs font-semibold text-white">
                {mod.stat}
              </p>
            </div>
          ))}

          <div className="flex flex-col justify-center rounded-xl border border-[#FF5500]/35 bg-[#FF5500]/10 p-2.5">
            <p className="text-[10px] font-medium text-[#FF8547]">5 Modules</p>
            <p className="mt-0.5 text-[11px] font-semibold text-white">
              MySQL Synced
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ml") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#161311] via-[#101010] to-[#0A0A0A] p-4 sm:p-5">
        <div className="pointer-events-none absolute right-2 top-0 h-32 w-32 rounded-full bg-[#FF5500]/18 blur-2xl" />

        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
            <BarChart3 className="h-3.5 w-3.5 text-[#FF5500]" />
            <span>predict_grades.ipynb • Scikit-Learn</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            <TrendingUp className="h-2.5 w-2.5" />
            R² 0.91
          </span>
        </div>

        {/* Analytics Chart Bars + Metrics */}
        <div className="my-auto grid grid-cols-12 items-end gap-3 pt-3">
          <div className="col-span-7 flex h-24 items-end gap-2 rounded-xl border border-[#262626] bg-[#141414] p-3">
            {[42, 58, 52, 74, 68, 88, 94].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#FF5500]/45 to-[#FF5500]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="col-span-5 space-y-2">
            <div className="rounded-xl border border-[#262626] bg-[#141414] p-2.5">
              <p className="text-[10px] text-[#A1A1AA]">Features</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                Study • Attendance
              </p>
            </div>
            <div className="rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/10 p-2.5">
              <p className="text-[10px] text-[#FF8547]">Prediction</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                Grade A (91.4%)
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "password") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#151210] via-[#0F0F0F] to-[#0A0A0A] p-4 sm:p-5 font-mono">
        <div className="pointer-events-none absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-[#FF5500]/18 blur-2xl" />

        {/* Terminal Top */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA]">
            <Terminal className="h-3.5 w-3.5 text-[#FF5500]" />
            <span>vault_cli.py — Fernet AES-128</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#FF5500]/30 bg-[#FF5500]/10 px-2 py-0.5 text-[10px] text-[#FF8547]">
            <Lock className="h-2.5 w-2.5" />
            PIN Verified
          </span>
        </div>

        {/* Terminal Output */}
        <div className="my-auto space-y-2 pt-2 text-[11px]">
          <div className="text-[#A1A1AA]">
            <span className="text-[#FF5500]">$</span> python vault.py --unlock
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Master PIN verified. Fernet key loaded.</span>
          </div>
          <div className="rounded-xl border border-[#262626] bg-[#141414] p-2.5 text-[10px]">
            <div className="flex justify-between text-[#A1A1AA]">
              <span>github.com</span>
              <span className="text-white">gAAAAABm...x9K=</span>
            </div>
            <div className="mt-1.5 flex justify-between text-[#A1A1AA]">
              <span>mysql_local</span>
              <span className="text-white">gAAAAABm...q2P=</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141211] via-[#0F0F0F] to-[#0A0A0A] p-4 sm:p-5">
      <div className="pointer-events-none absolute -bottom-8 right-6 h-32 w-32 rounded-full bg-[#FF5500]/18 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
          <HeartPulse className="h-3.5 w-3.5 text-[#FF5500]" />
          <span>hospital-portal/operations</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-400">
          <Activity className="h-2.5 w-2.5" />
          24/7 Active
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2.5 pt-3">
        <div className="rounded-xl border border-[#262626] bg-[#141414] p-3">
          <ClipboardList className="h-4 w-4 text-[#FF5500]" />
          <p className="mt-2.5 text-xs font-semibold text-white">Patients</p>
          <p className="text-[10px] text-[#A1A1AA]">Records &amp; OPD</p>
        </div>
        <div className="rounded-xl border border-[#262626] bg-[#141414] p-3">
          <Activity className="h-4 w-4 text-[#FF5500]" />
          <p className="mt-2.5 text-xs font-semibold text-white">Departments</p>
          <p className="text-[10px] text-[#A1A1AA]">Ward Routing</p>
        </div>
        <div className="rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/10 p-3">
          <HeartPulse className="h-4 w-4 text-[#FF8547]" />
          <p className="mt-2.5 text-xs font-semibold text-white">Triage</p>
          <p className="text-[10px] text-[#FF8547]">Clean UI Flow</p>
        </div>
      </div>
    </div>
  );
}
