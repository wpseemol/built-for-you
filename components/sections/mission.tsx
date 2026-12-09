export function MissionSection() {
  return (
    <section
      id="about"
      className="bg-ink text-background dark:bg-foreground dark:text-background"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div data-animate="fade-up" className="mx-auto max-w-4xl text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-[1.15] font-semibold text-balance">
            We build digital experiences that put you ahead of your competition.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-background/70 dark:text-background/70">
            From discovery to launch, we keep strategy, design, and engineering in
            one room — so the work stays coherent and the outcomes stay measurable.
          </p>
        </div>

        <div
          data-animate="stagger"
          className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
        >
          {[
            { label: "Strategy sessions", tone: "bg-sky-700/80" },
            { label: "Design critique", tone: "bg-slate-600/80" },
            { label: "Build reviews", tone: "bg-indigo-800/70" },
            { label: "Launch readiness", tone: "bg-zinc-600/80" },
          ].map((item) => (
            <div
              key={item.label}
              data-animate-child
              data-parallax="-8"
              className={`relative aspect-[3/4] overflow-hidden rounded-2xl ${item.tone}`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.55))]" />
              <div className="absolute inset-0 opacity-30 mix-blend-overlay grain" />
              <p className="absolute inset-x-3 bottom-3 text-sm font-medium text-white sm:inset-x-4 sm:bottom-4">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
