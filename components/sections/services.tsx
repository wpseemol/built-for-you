"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Brush,
  Clapperboard,
  Code2,
  Megaphone,
  Palette,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const serviceIcons: Record<string, LucideIcon> = {
  "digital-marketing": Megaphone,
  "graphic-design": PenTool,
  video: Clapperboard,
  uiux: Brush,
  branding: Palette,
  mobile: Smartphone,
  api: Code2,
};

export function ServicesSection() {
  const [active, setActive] = useState<string>(site.services[0]?.id ?? "");
  const manualRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const current =
    site.services.find((service) => service.id === active) ?? site.services[0];

  const selectService = (id: string, fromUser = false) => {
    if (fromUser) manualRef.current = true;
    setActive(id);
  };

  useEffect(() => {
    if (!sectionRef.current || !listRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const items =
      listRef.current.querySelectorAll<HTMLElement>("[data-service-row]");
    if (!items.length) return;

    const triggers: ScrollTrigger[] = [];

    items.forEach((item) => {
      const id = item.dataset.serviceId;
      if (!id) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => {
            if (!manualRef.current) setActive(id);
          },
          onEnterBack: () => {
            if (!manualRef.current) setActive(id);
          },
        })
      );
    });

    triggers.push(
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => {
          manualRef.current = false;
        },
        onLeaveBack: () => {
          manualRef.current = false;
        },
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-t border-black/10 bg-[#ecece6] py-20 sm:py-28 dark:border-white/15 dark:bg-[#24271f]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Services
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] font-semibold">
            Seven ways we help brands grow.
          </h2>
          <div data-line className="lime-rule mt-6 h-1 w-24 origin-left" />
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Scroll or hover a service to open what&apos;s included — from the
            Built for You plan.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div
            ref={listRef}
            data-reveal-group
            className="divide-y divide-border border-y border-border"
          >
            {site.services.map((service, i) => (
              <button
                key={service.id}
                id={service.id}
                type="button"
                data-reveal-item
                data-service-row
                data-service-id={service.id}
                onMouseEnter={() => selectService(service.id, true)}
                onFocus={() => selectService(service.id, true)}
                onClick={() => selectService(service.id, true)}
                className={cn(
                  "flex w-full items-start gap-4 py-5 text-left transition-colors",
                  active === service.id
                    ? "text-foreground"
                    : "text-foreground/55 hover:text-foreground"
                )}
              >
                <span className="pt-1 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className={cn(
                      "block font-heading text-xl font-semibold tracking-tight md:text-2xl",
                      active === service.id && "text-[#2f6bff]"
                    )}
                  >
                    {service.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground lg:hidden">
                    {service.summary}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {current ? (
            <div
              data-reveal
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <div
                key={current.id}
                className="overflow-hidden border border-border bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#1c1f18] dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
              >
                <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-[220px] bg-[#eef3ff] dark:bg-[#10120e] sm:min-h-[320px]">
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-start gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e8f0ff] dark:bg-[#2f6bff]/15">
                        {(() => {
                          const Icon = serviceIcons[current.id] ?? Megaphone;
                          return <Icon className="size-5 text-[#2f6bff]" />;
                        })()}
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.16em] text-[#2f6bff] uppercase">
                          Included work
                        </p>
                        <h3
                          className="mt-1 text-2xl font-semibold tracking-tight"
                          style={{
                            fontFamily:
                              "var(--font-serif), ui-serif, Georgia, serif",
                          }}
                        >
                          {current.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {current.summary}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5">
                      {current.items.map((item) => {
                        const Icon = serviceIcons[current.id] ?? Megaphone;
                        return (
                          <li key={item}>
                            <div className="flex items-center gap-3 border-b border-border/80 py-3 text-sm text-foreground/85 last:border-b-0 dark:border-white/10">
                              <Icon className="size-4 shrink-0 text-foreground/50" />
                              <span>{item}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <a
                      href="#contact"
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "mt-6 h-10 rounded-full bg-foreground px-5 text-background hover:bg-foreground/90"
                      )}
                    >
                      Get a quote for {current.title}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
