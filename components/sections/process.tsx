import { site } from "@/lib/site";

export function ProcessSection() {
  return (
    <section id="process" className="bg-charcoal text-paper">
      <div data-process-pin className="section-max section-pad flex min-h-[100svh] flex-col justify-center py-16">
        <div data-reveal>
          <p className="text-[11px] font-medium tracking-[0.2em] text-brand uppercase">
            Our process
          </p>
          <h2 className="mt-3 max-w-xl font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold">
            Discovery to delivery — without the fog.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-5 md:gap-3">
          {site.process.map((item, i) => (
            <article
              key={item.step}
              data-process-step
              className="border border-white/10 bg-white/[0.03] p-5"
              style={{ opacity: i === 0 ? 1 : 0.35 }}
            >
              <p className="font-mono text-xs text-brand">{item.step}</p>
              <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/55">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-lg text-sm text-paper/45 md:hidden">
          Scroll to move through each stage.
        </p>
      </div>
    </section>
  );
}
