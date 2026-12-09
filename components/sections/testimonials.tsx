import { site } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          data-animate="fade-up"
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          What our clients say
        </h2>
        <div
          data-animate="stagger"
          className="mt-12 grid gap-4 md:grid-cols-3"
        >
          {site.testimonials.map((item) => (
            <blockquote
              key={item.name}
              data-animate-child
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6"
            >
              <p className="flex-1 text-[0.95rem] leading-relaxed text-foreground/90">
                “{item.quote}”
              </p>
              <footer className="mt-8 border-t border-border pt-4">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
