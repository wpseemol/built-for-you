import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function WorksSection() {
  return (
    <section id="work" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-animate="fade-up"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-brand uppercase">
              Ideas brought to life
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Our selected works
            </h2>
          </div>
          <Button
            nativeButton={false}
            render={<a href="#contact" />}
            variant="outline"
            className="h-10 w-fit rounded-md"
          >
            Explore our work
            <ArrowUpRight data-icon="inline-end" className="size-4" />
          </Button>
        </div>

        <div
          data-animate="stagger"
          className="mt-12 grid gap-5 md:grid-cols-2"
        >
          {site.works.map((work, index) => (
            <article
              key={work.title}
              data-animate-child
              className={`group overflow-hidden rounded-2xl border border-border bg-card ${
                index === 0 ? "md:row-span-1" : ""
              }`}
            >
              <div
                className={`relative aspect-[16/10] bg-gradient-to-br ${work.tone}`}
              >
                <div className="absolute inset-0 opacity-25 grain" />
                <div className="absolute inset-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-[2px]" />
                <span className="absolute top-5 left-5 rounded-md bg-black/35 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                  {work.tag}
                </span>
              </div>
              <div className="space-y-2 p-5 sm:p-6">
                <p className="text-xs tracking-wide text-muted-foreground uppercase">
                  {work.title}
                </p>
                <h3 className="font-heading text-xl leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-brand">
                  {work.result}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {work.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
