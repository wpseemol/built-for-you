import { site } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="overflow-hidden bg-background py-20 sm:py-24">
      <div className="section-max section-pad">
        <h2
          data-reveal
          className="font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold"
        >
          Client notes
        </h2>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20" />
        <div data-marquee-track className="flex w-max gap-4 px-5 will-change-transform">
          {[...site.testimonials, ...site.testimonials].map((item, i) => (
            <blockquote
              key={`${item.name}-${i}`}
              className="w-[min(85vw,380px)] shrink-0 border border-border bg-card p-6"
            >
              <p
                className="text-lg leading-relaxed italic"
                style={{ fontFamily: "var(--font-serif), ui-serif, Georgia, serif" }}
              >
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
