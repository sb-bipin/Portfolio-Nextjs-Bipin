import {
  Braces,
  Code2,
  Database,
  FlaskConical,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { marqueeSkills, skillGroups } from "@/lib/data";

const groupIcons = [Code2, Braces, Database, Wrench, FlaskConical];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden border-t border-line py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills & technologies"
          title={
            <>
              The toolkit behind <span className="text-gradient">the work</span>.
            </>
          }
          description="A stack built around .NET and Angular, with room to explore what comes next."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index];
            return (
              <Reveal key={group.title} delay={index * 0.05}>
                <div className="spotlight group h-full rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40">
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                    <span className="font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{group.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line bg-background/50 px-3 py-1.5 text-xs text-muted transition-colors group-hover:border-accent/30 group-hover:text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="relative mt-20 border-y border-line py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
          <div className="marquee-track" aria-label="Technologies I work with">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {marqueeSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-8 whitespace-nowrap px-4 font-display text-lg font-medium tracking-tight text-muted/70 sm:text-xl"
                  >
                    {skill}
                    <span className="size-1.5 rotate-45 bg-accent/70" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
