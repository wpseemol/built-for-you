import { site } from "@/lib/site";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-24">
      <div
        className="pointer-events-none absolute -top-24 right-0 size-[28rem] rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          data-animate="fade-up"
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          A proven track record
        </h2>
        <div
          data-animate="stagger"
          className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6"
        >
          {site.stats.map((stat) => (
            <div key={stat.label} data-animate-child>
              <p className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
