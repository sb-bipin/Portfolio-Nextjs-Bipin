"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile, socials } from "@/lib/data";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "A little more detail helps — 10 characters minimum."),
});

type FormValues = z.infer<typeof schema>;

const socialIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to send message.");
      }

      toast.success("Message sent successfully.");
      reset();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to send message.";
      toast.error(message);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy — please select the address manually");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute bottom-[-18rem] left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <SectionHeading
          index="05"
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">good</span>.
            </>
          }
          description="Have a project, a role, or just a question? I'd love to hear about it."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Let&apos;s talk.
              </p>
              <p className="mt-4 max-w-md text-base leading-8 text-muted">
                I&apos;m always interested in thoughtful projects, collaborations,
                and new challenges. The fastest way to reach me is email.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 space-y-3">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spotlight group flex items-center justify-between rounded-2xl border border-line bg-surface/50 px-5 py-4 transition-colors hover:border-accent/40"
                    >
                      <span className="flex items-center gap-3 text-sm">
                        <Icon className="size-4 text-accent" aria-hidden="true" />
                        <span className="font-medium">{social.label}</span>
                        <span className="hidden text-muted sm:inline">
                          {social.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy email
                </button>
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <MapPin className="size-3.5 text-accent-2" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-3xl border border-line bg-surface/60 p-6 sm:p-8"
            >
              <div className="mb-7">
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  Send a message
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  I&apos;ll get back to you as soon as I can.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="How should I call you?"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                    className="w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Your email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                    className="w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    Your message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me what you have in mind…"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    {...register("message")}
                    className="w-full resize-none rounded-xl border border-line bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-1.5 text-xs text-red-400">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                {isSubmitting ? null : (
                  <Check className="size-4" aria-hidden="true" />
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
