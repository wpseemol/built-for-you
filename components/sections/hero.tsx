import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-mesh absolute inset-0" aria-hidden />
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-soft-light"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:pt-24">
        <div className="hero-enter max-w-3xl">
          <p className="font-heading text-sm font-semibold tracking-[0.18em] text-brand uppercase">
            {site.name}
          </p>
          <h1 className="mt-5 text-[clamp(2.35rem,6vw,4.35rem)] leading-[1.05] font-semibold text-balance text-foreground">
            We turn ideas into experiences built for you.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            An agency blending strategy, design, and engineering — the clarity of
            a growth studio with the craft of a product team.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              nativeButton={false}
              render={<a href="#contact" />}
              size="lg"
              className="h-11 rounded-md bg-primary px-5 text-primary-foreground hover:bg-primary/90"
            >
              Start a project
              <ArrowRight data-icon="inline-end" className="size-4" />
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#work" />}
              variant="outline"
              size="lg"
              className="h-11 rounded-md px-5"
            >
              See selected work
            </Button>
          </div>
        </div>

        <div
          data-animate="fade-up"
          className="mt-16 border-t border-border/70 pt-6"
        >
          <p className="mb-4 text-xs tracking-wider text-muted-foreground uppercase">
            Trusted by teams building in public
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {site.clients.slice(0, 6).map((client) => (
              <span
                key={client}
                className="font-heading text-sm font-medium tracking-tight text-foreground/55"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
