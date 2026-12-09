import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const HEADLINE_LINES = ["We Make Brands", "Impossible to Ignore."];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-paper">
      <div className="pointer-events-none absolute inset-0 grid-noise opacity-40" />
      <div className="pointer-events-none absolute top-0 right-0 h-[42vh] w-[42vw] bg-[radial-gradient(circle_at_center,rgba(182,243,74,0.16),transparent_68%)]" />

      <div className="section-max section-pad relative flex min-h-[calc(100svh-4rem)] flex-col justify-between py-16 sm:py-20">
        <div>
          <p className="hero-fade text-[11px] font-medium tracking-[0.22em] text-brand uppercase">
            Creative Digital Agency
          </p>

          <h1 className="mt-6 max-w-5xl text-[clamp(2.6rem,8vw,6.4rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden py-[0.04em]">
                <span
                  className="hero-line block"
                  style={{ animationDelay: `${0.08 + i * 0.12}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-8 max-w-xl text-base leading-relaxed text-paper/65 sm:text-lg [animation-delay:0.55s]">
            {site.hero.support}
          </p>

          <div className="hero-fade mt-10 flex flex-wrap gap-3 [animation-delay:0.68s]">
            <a
              href="#services"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-sm bg-brand px-5 text-brand-foreground hover:bg-brand/90"
              )}
            >
              Explore Services
            </a>
            <a
              href="#work"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 rounded-sm border-paper/25 bg-transparent px-5 text-paper hover:bg-paper/5"
              )}
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "ghost" }),
                "h-11 rounded-sm px-5 text-paper/80 hover:bg-paper/5 hover:text-paper"
              )}
            >
              Get a Quote
            </a>
          </div>
        </div>

        <div className="hero-fade mt-16 flex flex-col gap-4 border-t border-paper/15 pt-6 [animation-delay:0.82s] sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-sm text-paper/50">
            Fixed packages for clear scopes. Custom quotes for complex builds —
            including API & automation.
          </p>
          <p
            className="text-2xl text-brand italic sm:text-3xl"
            style={{ fontFamily: "var(--font-serif), ui-serif, Georgia, serif" }}
          >
            {site.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
