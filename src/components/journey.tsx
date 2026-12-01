"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education, experience } from "@/lib/data";
import type { TimelineEntry } from "@/lib/data";
import { cn } from "@/lib/utils";

type Tab = "experience" | "education";

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative ml-3 border-l border-line pl-8 sm:pl-10">
      {entries.map((entry, index) => (
        <div key={`${entry.role}-${entry.organization}`} className="relative pb-10 last:pb-0">
          <span className="absolute -left-[2.6rem] top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-accent bg-background sm:-left-[3.1rem]">
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {entry.role}
            </h3>
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              {entry.period}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium text-accent">
            {entry.organization}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            {entry.description}
          </p>
          {index < entries.length - 1 ? (
            <span className="absolute -bottom-5 left-0 h-10 w-px bg-gradient-to-b from-line to-transparent" />
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function Journey() {
  const [tab, setTab] = useState<Tab>("experience");
  const reduceMotion = useReducedMotion();
  const tabs: { id: Tab; label: string }[] = [
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
  ];

  return (
    <section id="journey" className="relative border-t border-line py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="The journey"
          title={
            <>
              Where I&apos;ve been, and <span className="text-gradient">what&apos;s next</span>.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <Reveal>
              <div className="inline-flex gap-2 rounded-full border border-line bg-surface/60 p-1">
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-pressed={tab === item.id}
                    className={cn(
                      "relative rounded-full px-5 py-2 text-sm transition-colors",
                      tab === item.id
                        ? "text-background"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {tab === item.id ? (
                      <motion.span
                        layoutId={reduceMotion ? undefined : "active-journey-tab"}
                        className="absolute inset-0 rounded-full bg-foreground"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-8 max-w-xs text-sm leading-7 text-muted">
                From an internship at Nepal Telecom to enterprise systems at Imark,
                every step has added a new layer to how I build and ship software.
              </p>
            </Reveal>
          </div>

          <div className="min-h-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
              >
                <Timeline entries={tab === "experience" ? experience : education} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
