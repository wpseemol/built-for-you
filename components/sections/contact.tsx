"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-animate="fade-up">
          <p className="text-xs font-medium tracking-[0.16em] text-brand uppercase">
            Let’s talk
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Let’s discuss your next big project.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Tell us what you’re building. We’ll reply with a clear next step —
            usually within one business day.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["bg-sky-700", "bg-slate-600", "bg-indigo-700"].map((tone) => (
                <span
                  key={tone}
                  className={`size-9 rounded-full border-2 border-background ${tone}`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Direct access to senior strategists & designers
            </p>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>

        <form
          data-animate="fade-up"
          className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" placeholder="Alex Rivera" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="alex@company.com"
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" placeholder="Company name" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="message">How can we help?</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Project goals, timeline, or links…"
                className="min-h-28"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            className="mt-6 h-11 w-full rounded-md bg-brand text-brand-foreground hover:bg-brand/90 sm:w-auto sm:px-8"
          >
            Send message
          </Button>
        </form>
      </div>
    </section>
  );
}
