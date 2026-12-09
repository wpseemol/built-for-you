import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function InsightsSection() {
  return (
    <section id="insights" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-animate="fade-up"
          className="flex items-end justify-between gap-4"
        >
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Insights
          </h2>
          <Button variant="outline" className="h-9 rounded-md" disabled>
            View all
          </Button>
        </div>
        <div data-animate="stagger" className="mt-10 grid gap-5 md:grid-cols-2">
          {site.insights.map((post, i) => (
            <article
              key={post.title}
              data-animate-child
              className="overflow-hidden rounded-2xl border border-border"
            >
              <div
                className={`aspect-[16/9] ${
                  i === 0
                    ? "bg-gradient-to-br from-slate-800 via-brand/50 to-sky-900"
                    : "bg-gradient-to-br from-zinc-800 via-indigo-950 to-slate-700"
                }`}
              >
                <div className="size-full opacity-25 grain" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-lg font-semibold tracking-tight text-balance">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
