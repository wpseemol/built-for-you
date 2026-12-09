import { site } from "@/lib/site";

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-20 sm:py-28">
      <div className="section-max section-pad">
        <div data-reveal className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Services
          </p>
          <h2
            data-scrub-title
            className="mt-3 font-heading text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] font-semibold"
          >
            Seven ways we help brands grow.
          </h2>
          <div data-line className="lime-rule mt-6 h-1 w-24 origin-left" />
        </div>

        <div data-reveal-group className="mt-12 divide-y divide-border border-y border-border">
          {site.services.map((service, i) => (
            <article
              key={service.id}
              data-reveal-item
              className="group grid gap-4 py-7 md:grid-cols-[0.15fr_0.9fr_1.2fr] md:items-start md:gap-8 md:py-9"
            >
              <p className="font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="font-heading text-xl font-semibold tracking-tight transition-colors group-hover:text-[color:var(--brand)] md:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 md:justify-end">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-border bg-card px-2.5 py-1 text-xs text-foreground/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
