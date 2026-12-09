import { site } from "@/lib/site";

export function WhySection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="section-max section-pad">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              Why choose us
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-tight">
              Creativity with a clear workflow.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Built for You is a creative digital agency for brands that need
              design, video, marketing, and technology in one place — without the
              agency fluff.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <p className="font-heading text-4xl font-semibold">
                  <span data-count="7">0</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Service lanes</p>
              </div>
              <div>
                <p className="font-heading text-4xl font-semibold">
                  <span data-count="2">0</span>+
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Markets served</p>
              </div>
            </div>
          </div>

          <div data-reveal-group className="grid gap-4 sm:grid-cols-2">
            {site.why.map((item) => (
              <article
                key={item.title}
                data-reveal-item
                className="border border-border bg-card p-5 sm:p-6"
              >
                <div className="mb-4 h-1 w-8 bg-brand" />
                <h3 className="font-heading text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
