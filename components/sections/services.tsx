"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

function TypeChars({
  text,
  className,
  replayKey,
}: {
  text: string;
  className?: string;
  replayKey: string;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const chars = el.querySelectorAll<HTMLElement>("[data-char]");
    if (!chars.length) return;

    if (
      first.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      first.current = false;
      gsap.set(chars, { clearProps: "all" });
      return;
    }

    const tween = gsap.fromTo(
      chars,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.018,
        ease: "power3.out",
        onComplete: () => gsap.set(chars, { clearProps: "all" }),
      }
    );

    return () => {
      tween.kill();
      gsap.set(chars, { clearProps: "all" });
    };
  }, [replayKey, text]);

  return (
    <span ref={root} className={cn("inline-block", className)} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={`${replayKey}-${i}-${char}`}
          data-char
          aria-hidden
          className="inline-block whitespace-pre"
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export function ServicesSection() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const current = site.services[index] ?? site.services[0];
  const Icon = serviceIcons[current?.id ?? ""] ?? Megaphone;

  const goTo = (next: number, syncScroll = false) => {
    const clamped = Math.max(0, Math.min(site.services.length - 1, next));
    if (clamped !== indexRef.current) {
      indexRef.current = clamped;
      setIndex(clamped);
    }
    if (syncScroll && triggerRef.current) {
      const st = triggerRef.current;
      const steps = site.services.length;
      const progress = (clamped + 0.5) / steps;
      const y = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const pin = pinRef.current;
    const section = sectionRef.current;
    if (!pin || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const steps = site.services.length;
    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: pin,
        start: "top top+=72",
        end: () => `+=${steps * window.innerHeight * 0.55}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(
            steps - 1,
            Math.floor(self.progress * steps)
          );
          goTo(next);
        },
      });
    }, section);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const image = imageRef.current;
    if (!panel || !image) return;

    const items = panel.querySelectorAll<HTMLElement>("[data-panel-item]");
    const restore = () => {
      gsap.set([image, ...items], { clearProps: "all" });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      restore();
      return;
    }

    const tween = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: restore,
    });
    tween.fromTo(
      image,
      { autoAlpha: 0.35, scale: 1.04 },
      { autoAlpha: 1, scale: 1, duration: 0.55 },
      0
    );
    tween.fromTo(
      items,
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
      },
      0.08
    );

    const activeRow = listRef.current?.querySelector<HTMLElement>(
      `[data-service-id="${current?.id}"]`
    );
    activeRow?.scrollIntoView({ block: "nearest", behavior: "smooth" });

    return () => {
      tween.kill();
      restore();
    };
  }, [index, current?.id]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-t border-black/10 bg-[#ecece6] dark:border-white/15 dark:bg-[#24271f]"
    >
      <div
        ref={pinRef}
        className="mx-auto flex min-h-[100svh] w-full max-w-[1200px] flex-col justify-center px-5 py-16 sm:px-8 sm:py-20"
      >
        <div data-reveal className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.2em] text-brand uppercase">
            Services
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] font-semibold">
            Seven ways we help brands grow.
          </h2>
          <div data-line className="lime-rule mt-6 h-1 w-24 origin-left" />
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Scroll to slide through each service — image and copy animate in.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div
            ref={listRef}
            className="divide-y divide-border border-y border-border max-lg:max-h-none lg:max-h-[min(70vh,560px)] lg:overflow-y-auto lg:pr-2"
          >
            {site.services.map((service, i) => (
              <button
                key={service.id}
                id={service.id}
                type="button"
                data-service-id={service.id}
                onClick={() => goTo(i, true)}
                onMouseEnter={() => {
                  if (window.innerWidth < 1024) goTo(i);
                }}
                className={cn(
                  "flex w-full items-start gap-4 py-5 text-left transition-colors",
                  index === i
                    ? "text-foreground"
                    : "text-foreground/45 hover:text-foreground"
                )}
              >
                <span className="pt-1 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "block font-heading text-xl font-semibold tracking-tight md:text-2xl",
                    index === i && "text-[#2f6bff]"
                  )}
                >
                  {service.title}
                </span>
              </button>
            ))}
          </div>

          {current ? (
            <div className="overflow-hidden border border-border bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#1c1f18] dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
                <div
                  ref={imageRef}
                  className="relative min-h-[220px] bg-[#eef3ff] dark:bg-[#10120e] sm:min-h-[360px]"
                >
                  <Image
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority={index === 0}
                  />
                </div>

                <div ref={panelRef} className="p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e8f0ff] dark:bg-[#2f6bff]/15">
                      <Icon className="size-5 text-[#2f6bff]" />
                    </div>
                    <div>
                      <p
                        data-panel-item
                        className="text-[11px] tracking-[0.16em] text-[#2f6bff] uppercase"
                      >
                        Included work
                      </p>
                      <h3
                        className="mt-1 text-2xl font-semibold tracking-tight"
                        style={{
                          fontFamily:
                            "var(--font-serif), ui-serif, Georgia, serif",
                        }}
                      >
                        <TypeChars
                          text={current.title}
                          replayKey={current.id}
                        />
                      </h3>
                      <p
                        data-panel-item
                        className="mt-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        {current.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5">
                    {current.items.map((item) => (
                      <li key={`${current.id}-${item}`} data-panel-item>
                        <div className="flex items-center gap-3 border-b border-border/80 py-3 text-sm text-foreground/85 last:border-b-0 dark:border-white/10">
                          <Icon className="size-4 shrink-0 text-foreground/50" />
                          <span>{item}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <a
                    data-panel-item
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
          ) : null}
        </div>
      </div>
    </section>
  );
}
