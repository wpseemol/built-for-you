import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PackagesSection() {
  return (
    <section id="packages" className="bg-background py-20 sm:py-28">
      <div className="section-max section-pad">
        <div data-reveal className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Pricing / Packages
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold">
            Fixed packages. Custom quotes when you need them.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Starter, Growth, and Premium for defined scopes. API, automation, and
            complex builds get a separate quotation.
          </p>
        </div>

        <div data-reveal-group className="mt-12 grid gap-4 lg:grid-cols-3">
          {site.packages.map((pack) => (
            <article
              key={pack.name}
              data-reveal-item
              className={cn(
                "flex flex-col border border-border bg-card p-6 sm:p-7",
                pack.featured && "border-brand bg-charcoal text-paper"
              )}
            >
              {pack.featured ? (
                <p className="text-[11px] tracking-[0.16em] text-brand uppercase">
                  Most chosen
                </p>
              ) : (
                <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  Package
                </p>
              )}
              <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                {pack.name}
              </h3>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed",
                  pack.featured ? "text-paper/65" : "text-muted-foreground"
                )}
              >
                {pack.blurb}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {pack.fits.map((fit) => (
                  <li
                    key={fit}
                    className={cn(
                      "border-t pt-2.5 text-sm",
                      pack.featured ? "border-white/10" : "border-border"
                    )}
                  >
                    {fit}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={cn(
                  buttonVariants(),
                  "mt-8 h-10 rounded-sm",
                  pack.featured
                    ? "bg-brand text-brand-foreground hover:bg-brand/90"
                    : "bg-primary text-primary-foreground"
                )}
              >
                Get a Quote
              </a>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="mt-6 border border-dashed border-border bg-card/50 p-5 sm:p-6"
        >
          <p className="font-heading text-lg font-semibold tracking-tight">
            Custom Development
          </p>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            API projects are priced on scope, complexity, documentation, testing,
            and maintenance — not a one-size package.
          </p>
        </div>
      </div>
    </section>
  );
}
