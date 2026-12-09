import { site } from "@/lib/site";

export function ClientsMarquee() {
  const row = [...site.clients, ...site.clients];

  return (
    <section
      data-animate="marquee"
      className="overflow-hidden border-y border-border bg-background py-8"
      aria-label="Client list"
    >
      <div className="mx-auto mb-5 max-w-6xl px-5 text-center sm:px-8">
        <p className="text-sm text-muted-foreground">
          Chosen by growing brands for strategic digital work.
        </p>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />
        <div data-marquee-track className="flex w-max gap-12 px-6 will-change-transform">
          {row.map((client, i) => (
            <span
              key={`${client}-${i}`}
              className="font-heading shrink-0 text-lg font-semibold tracking-tight text-foreground/40"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
