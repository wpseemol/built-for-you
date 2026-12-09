"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="bg-charcoal py-20 text-paper sm:py-28">
      <div className="section-max section-pad grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <p className="text-[11px] font-medium tracking-[0.2em] text-brand uppercase">
            Contact / Get a Quote
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.9rem,4vw,3.1rem)] font-semibold tracking-tight">
            Tell us what you’re building.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/60">
            Share your service, budget range, and deadline. We’ll reply with the
            right package — or a custom quote.
          </p>
          <div className="mt-8 space-y-2 text-sm text-paper/70">
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-brand">
                {site.email}
              </a>
            </p>
            <p>{site.phone}</p>
            <p>
              <a href={site.whatsapp} className="hover:text-brand">
                Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <form
          data-reveal
          className="border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-paper/80">
                Full name
              </Label>
              <Input
                id="name"
                name="name"
                required
                className="rounded-sm border-white/15 bg-transparent text-paper"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-paper/80">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-sm border-white/15 bg-transparent text-paper"
                placeholder="you@company.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service" className="text-paper/80">
                Service
              </Label>
              <select
                id="service"
                name="service"
                className="h-8 w-full rounded-sm border border-white/15 bg-transparent px-2.5 text-sm text-paper outline-none"
                defaultValue=""
                required
              >
                <option value="" disabled className="text-black">
                  Select a service
                </option>
                {site.services.map((s) => (
                  <option key={s.id} value={s.id} className="text-black">
                    {s.title}
                  </option>
                ))}
                <option value="custom" className="text-black">
                  Custom / Multiple
                </option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-paper/80">
                Budget
              </Label>
              <select
                id="budget"
                name="budget"
                className="h-8 w-full rounded-sm border border-white/15 bg-transparent px-2.5 text-sm text-paper outline-none"
                defaultValue=""
              >
                <option value="" disabled className="text-black">
                  Select a range
                </option>
                <option value="starter" className="text-black">
                  Starter
                </option>
                <option value="growth" className="text-black">
                  Growth
                </option>
                <option value="premium" className="text-black">
                  Premium
                </option>
                <option value="custom" className="text-black">
                  Custom quote
                </option>
              </select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="deadline" className="text-paper/80">
                Deadline
              </Label>
              <Input
                id="deadline"
                name="deadline"
                className="rounded-sm border-white/15 bg-transparent text-paper"
                placeholder="e.g. 4–6 weeks / ASAP"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="message" className="text-paper/80">
                Project details
              </Label>
              <Textarea
                id="message"
                name="message"
                required
                className="min-h-28 rounded-sm border-white/15 bg-transparent text-paper"
                placeholder="Goals, links, and anything we should know…"
              />
            </div>
          </div>
          <Button
            type="submit"
            className="mt-6 h-11 w-full rounded-sm bg-brand text-brand-foreground hover:bg-brand/90 sm:w-auto sm:px-8"
          >
            Submit inquiry
          </Button>
        </form>
      </div>
    </section>
  );
}
