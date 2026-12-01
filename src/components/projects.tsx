"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const chartBars = [38, 62, 45, 78, 55, 70, 92, 64];

function ProjectPreview({ project }: { project: Project }) {
  const isViolet = project.accent === "violet";
  const gradient = isViolet
    ? "from-accent/20 to-accent"
    : "from-accent-2/20 to-accent-2";

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-2">
      <div
        className="absolute -right-16 -top-20 size-56 rounded-full blur-3xl"
        style={{
          background: isViolet
            ? "color-mix(in srgb, var(--accent) 25%, transparent)"
            : "color-mix(in srgb, var(--accent-2) 25%, transparent)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 flex h-8 items-center gap-1.5 border-b border-line bg-surface/80 px-3 backdrop-blur-sm">
        <span className="size-2 rounded-full bg-accent/70" />
        <span className="size-2 rounded-full bg-accent-2/70" />
        <span className="size-2 rounded-full bg-line" />
        <span className="ml-3 truncate font-mono text-[10px] text-muted">
          {project.id}.app
        </span>
      </div>
      <div className="absolute inset-x-4 bottom-4 top-11 flex gap-3">
        <div className="hidden w-1/5 flex-col gap-2 rounded-lg border border-line bg-surface/70 p-3 sm:flex">
          <span className="h-2 w-10 rounded-full bg-accent/60" />
          <span className="mt-2 h-1.5 w-full rounded-full bg-line" />
          <span className="h-1.5 w-4/5 rounded-full bg-line" />
          <span className="h-1.5 w-3/5 rounded-full bg-line" />
          <span className="mt-auto h-6 w-full rounded-md bg-accent/15" />
        </div>
        <div className="flex-1 rounded-lg border border-line bg-surface/70 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2 w-20 rounded-full bg-foreground/25" />
            <span className="h-2 w-8 rounded-full bg-line" />
          </div>
          <div className="mt-4 flex h-[calc(100%-1.75rem)] items-end gap-1.5 sm:gap-2">
            {chartBars.map((height, index) => (
              <span
                key={index}
                className={cn(
                  "flex-1 rounded-t bg-gradient-to-t",
                  gradient,
                  index % 3 === 0 && "opacity-60",
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
      <span className="absolute right-4 top-12 font-display text-3xl font-bold text-foreground/10">
        {project.index}
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();

  const moveSpotlight = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={moveSpotlight}
      className="spotlight rounded-3xl border border-line bg-surface/60 p-4 transition-colors hover:border-accent/40 sm:p-5"
      style={
        {
          "--card-accent":
            project.accent === "violet" ? "var(--accent)" : "var(--accent-2)",
        } as CSSProperties
      }
    >
      <ProjectPreview project={project} />
      <div className="px-1 pb-1 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
          </div>
          <span className="shrink-0 rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            {project.category}
          </span>
        </div>

        <ul className="mt-5 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-sm text-muted"
            >
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-accent-2"
                aria-hidden="true"
              />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const reduceMotion = useReducedMotion();

  const visible = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Other") {
      return project.category !== "FinTech" && project.category !== "Enterprise";
    }
    return project.category === filter;
  });

  return (
    <section id="projects" className="relative border-t border-line py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Projects with <span className="text-gradient">real impact</span>.
            </>
          }
          description="A selection of systems built around banking, payments, devices, and the data that connects them."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  filter === item
                    ? "text-background"
                    : "text-muted hover:text-foreground",
                )}
              >
                {filter === item ? (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "active-project-filter"}
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-line" />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
            <span className="ml-auto font-mono text-xs text-muted">
              {String(visible.length).padStart(2, "0")} / {projects.length} projects
            </span>
          </div>
        </Reveal>

        <motion.div
          layout={!reduceMotion}
          className="grid gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <a
            href="https://github.com/sb-bipin"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
          >
            See more on GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
