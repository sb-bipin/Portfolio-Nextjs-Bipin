import { ArrowUp } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { profile, socials } from "@/lib/data";

const shloka = {
  sanskrit: [
    "ॐ गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः ।",
    "गुरुर्साक्षात् परं ब्रह्म तस्मै श्रीगुरवे नमः ॥",
  ],
  transliteration:
    "Gurur Brahma · Gurur Vishnu · Gurur Devo Maheshwarah · Guru Sakshat Param Brahma · Tasmai Shri Gurave Namah",
  meaning:
    "I bow to the Guru — the divine presence that is creation, preservation, and transformation.",
};

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div
        className="pointer-events-none absolute -bottom-48 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="relative flex flex-col items-center py-16 text-center sm:py-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-devanagari text-[13rem] leading-none text-foreground/[0.035] sm:text-[18rem]"
          >
            ॐ
          </span>

          <div className="relative z-10 flex flex-col items-center">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">
                Guru Vandana
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p
                lang="sa"
                className="mt-6 max-w-2xl font-devanagari text-xl leading-[2] text-foreground/90 text-balance sm:text-2xl sm:leading-[1.9] md:text-[1.75rem]"
              >
                <span className="block">{shloka.sanskrit[0]}</span>
                <span className="block">{shloka.sanskrit[1]}</span>
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mx-auto mt-7 max-w-xl text-[10px] uppercase leading-5 tracking-[0.16em] text-muted sm:text-xs">
                {shloka.transliteration}
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted/80">
                {shloka.meaning}
              </p>
            </Reveal>

            <div className="mt-8 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-line" />
              <span className="font-devanagari text-sm text-accent/60">॥</span>
              <span className="h-px w-10 bg-line" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-line py-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-muted">
              {profile.location} · © 2026 · All rights reserved
            </p>
          </div>

          <div className="flex items-center gap-5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {social.label}
              </a>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              className="flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
