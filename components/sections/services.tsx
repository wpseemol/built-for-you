import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-ink py-20 text-background sm:py-28 dark:bg-[#0c0f16]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-animate="fade-up"
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-brand uppercase">
              Capabilities
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              We deliver 360° solutions designed to drive growth.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-background/65">
            Pick a lane or run the full stack — we keep the same standards for
            craft and accountability either way.
          </p>
        </div>

        <div data-animate="stagger" className="mt-12 space-y-4">
          {site.services.map((service, i) => (
            <article
              key={service.title}
              data-animate-child
              className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 md:grid-cols-[1.1fr_0.9fr] md:items-center"
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-sm text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-background/70">
                  {service.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-background/80"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
                <Button
                  nativeButton={false}
                  render={<a href="#contact" />}
                  variant="secondary"
                  className="mt-6 h-10 rounded-md bg-background text-foreground hover:bg-background/90"
                >
                  Learn more
                  <ArrowRight data-icon="inline-end" className="size-4" />
                </Button>
              </div>
              <div className="relative hidden aspect-[5/3] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-brand/30 via-slate-700/40 to-transparent md:block">
                <div className="absolute inset-0 opacity-30 grain" />
                <div className="absolute right-6 bottom-6 left-6 h-16 rounded-lg border border-white/15 bg-white/10" />
                <div className="absolute top-6 right-8 size-16 rounded-full border border-white/20 bg-brand/40" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
