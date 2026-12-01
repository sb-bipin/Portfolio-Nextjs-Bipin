"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { ScrambleText } from "@/components/scramble-text";
import { profile, socials, stats } from "@/lib/data";
import { cn } from "@/lib/utils";

const socialIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("rise-in", className)}
      style={{ animationDelay: `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const moveSpotlight = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--hx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--hy", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      onMouseMove={moveSpotlight}
      className="group relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32"
    >
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--hx, 50%) var(--hy, 50%), color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-64 right-[-12%] h-[34rem] w-[34rem] rounded-full bg-accent-2/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Rise>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-xs text-muted backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
            </span>
            Open to collaboration & opportunities
          </div>
        </Rise>

        <Rise delay={0.05}>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.35em] text-muted sm:text-sm">
            Namaste, I&apos;m
          </p>
        </Rise>

        <h1 className="mt-4 font-display text-[clamp(4.25rem,15vw,11.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.065em]">
          <Rise delay={0.08}>
            <span className="block">Bipin</span>
          </Rise>
          <Rise delay={0.16}>
            <span className="block text-gradient">Poudel</span>
          </Rise>
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Rise delay={0.22}>
              <p className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                <ScrambleText text="Software Engineer" />
                <span className="text-muted"> & Full-Stack Developer</span>
              </p>
            </Rise>
            <Rise delay={0.28}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                {profile.intro}
              </p>
            </Rise>
            <Rise delay={0.34}>
              <div className="mt-8 flex flex-wrap gap-3">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-white"
                >
                  View my work
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent/60 hover:text-accent"
                >
                  Let&apos;s connect
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </motion.a>
              </div>
            </Rise>
          </div>

          <Rise delay={0.38}>
            <div className="grid grid-cols-3 gap-6 border-l border-line pl-6 lg:gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </Rise>
        </div>

        <Rise delay={0.44}>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
            <div className="flex items-center gap-5">
              {socials.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </a>
                );
              })}
              <span className="font-mono text-xs text-muted">{profile.location}</span>
            </div>
            <a
              href="#about"
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
            >
              Scroll to explore
              <span className="relative flex h-8 w-px items-start overflow-hidden bg-line">
                <span className="absolute inset-x-0 h-3 animate-[scroll-hint_2s_ease-in-out_infinite] bg-accent" />
              </span>
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
