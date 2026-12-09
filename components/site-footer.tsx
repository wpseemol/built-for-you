import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-charcoal text-paper">
      <div className="section-max section-pad grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight">
            {site.name}
          </p>
          <p className="mt-2 text-sm text-brand">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/65">
            {site.promise}
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.18em] text-paper/45 uppercase">
            Navigate
          </p>
          <ul className="mt-4 space-y-2.5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-paper/80 hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.18em] text-paper/45 uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-brand">
                {site.email}
              </a>
            </li>
            <li>{site.phone}</li>
            <li>
              <a href={site.whatsapp} className="hover:text-brand">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-max section-pad flex flex-col gap-2 py-5 text-xs text-paper/45 sm:flex-row sm:justify-between">
          <p>© 2026 {site.name}. Creative digital agency.</p>
          <p>Bangladesh · International</p>
        </div>
      </div>
    </footer>
  );
}
