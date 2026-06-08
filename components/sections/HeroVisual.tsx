"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, FileText, Phone } from "lucide-react";
import { cn } from "@/lib/cn";

const ease = [0.22, 0.61, 0.36, 1] as const;

const flows = [
  {
    icon: Phone,
    label: "Missed call",
    status: "Answered & booked",
    active: true,
  },
  {
    icon: FileText,
    label: "Dead estimate",
    status: "Revived into job",
    active: false,
  },
  {
    icon: CalendarCheck,
    label: "Maintenance",
    status: "Renewal sent",
    active: false,
  },
] as const;

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-green-tint blur-3xl"
        aria-hidden
      />

      <motion.div
        className={cn(
          "relative rounded-[1.375rem] border border-line bg-bg-elev p-6 sm:p-8",
          !shouldReduceMotion && "shadow-[0_24px_64px_rgba(0,0,0,0.45)]",
        )}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.2 }}
      >
        <div className="mb-6 border-b border-line pb-4">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted-2">
            Recovery flow
          </span>
        </div>

        <div className="space-y-4">
          {flows.map((flow, index) => {
            const Icon = flow.icon;
            return (
              <motion.div
                key={flow.label}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border border-line px-4 py-4",
                  flow.active ? "bg-black" : "bg-transparent",
                )}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, x: 16 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  ease,
                  delay: 0.35 + index * 0.12,
                }}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line",
                    flow.active && "border-green/30 bg-green-tint",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      flow.active ? "text-green" : "text-muted-2",
                    )}
                    strokeWidth={1.5}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-text">{flow.label}</p>
                  <p className="truncate text-xs text-muted-2">{flow.status}</p>
                </div>

                {flow.active && (
                  <div className="h-2 w-2 shrink-0 rounded-full bg-green" />
                )}
              </motion.div>
            );
          })}
        </div>

        {!shouldReduceMotion && (
          <motion.div
            className="absolute -bottom-3 -left-3 h-16 w-16 rounded-2xl border border-line bg-bg-elev"
            aria-hidden
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
