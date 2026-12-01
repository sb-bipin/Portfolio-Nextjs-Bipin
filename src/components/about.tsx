import Image from "next/image";
import {
  ArrowUpRight,
  Crosshair,
  Gauge,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/lib/data";

const principles = [
  {
    icon: Crosshair,
    title: "Domain ownership",
    text: "I like understanding the business problem all the way down, not just the ticket in front of me.",
  },
  {
    icon: Gauge,
    title: "Performance matters",
    text: "Refactoring and query optimization are part of the craft, not an afterthought.",
  },
  {
    icon: Sparkles,
    title: "Always learning",
    text: "From .NET and Angular to Django and React, I keep stretching the toolkit.",
  },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-line py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About me"
          title={
            <>
              Building things that <span className="text-gradient">last</span>.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-28">
            <Reveal>
              <div className="spotlight overflow-hidden rounded-3xl border border-line bg-surface">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/profile.jpg"
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 pt-28">
                    <p className="font-display text-2xl font-semibold text-white">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-sm text-white/70">
                      {profile.role} · {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-muted">
                  <MapPin className="size-3.5 text-accent-2" aria-hidden="true" />
                  {profile.location}
                </span>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  Download resume
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-balance sm:text-3xl md:text-[2.15rem]">
                {profile.about}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-7 text-justify text-base leading-8 text-muted hyphens-auto">
                My work spans card portals, POS device lifecycles, and transaction
                dashboards — systems where correctness and clarity matter as much
                as the interface on top. I gravitate toward clean architecture,
                thoughtful APIs, and the small details that make a product feel
                considered.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <blockquote className="my-10 border-l-2 border-accent pl-6 font-display text-xl italic tracking-tight sm:text-2xl">
                {profile.motto}
              </blockquote>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <Reveal key={principle.title} delay={0.18 + index * 0.06}>
                    <div className="h-full rounded-2xl border border-line bg-surface/60 p-5">
                      <Icon className="size-5 text-accent" aria-hidden="true" />
                      <h3 className="mt-4 font-display text-base font-semibold">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {principle.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={0.4}>
              <div className="mt-8 flex items-center gap-3 text-sm text-muted">
                <GraduationCap className="size-4 text-accent-2" aria-hidden="true" />
                Currently pursuing MCS.IT at Lincoln University
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
