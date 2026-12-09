"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Brush,
  ChevronDown,
  ChevronUp,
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

    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (
      first.current ||
      !desktop ||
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
  const [canUp, setCanUp] = useState(false);
  const [canDown, setCanDown] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const current = site.services[index] ?? site.services[0];
  const Icon = serviceIcons[current?.id ?? ""] ?? Megaphone;

  const syncListOverflow = () => {
    const el = listRef.current;
    if (!el) {
      setCanUp(false);
      setCanDown(false);
      return;
    }
    if (window.innerWidth < 1024) {
      setCanUp(false);
      setCanDown(false);
      return;
    }
    const max = el.scrollHeight - el.clientHeight;
    setCanUp(el.scrollTop > 2);
    setCanDown(el.scrollTop < max - 2);
  };

  const scrollListBy = (dir: -1 | 1) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ top: dir * 88, behavior: "smooth" });
  };

  const goTo = (next: number, syncScroll = false) => {
    const clamped = Math.max(0, Math.min(site.services.length - 1, next));
    if (clamped !== indexRef.current) {
      indexRef.current = clamped;
      setIndex(clamped);
    }
    if (syncScroll && triggerRef.current && window.innerWidth >= 1024) {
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

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const steps = site.services.length;
      triggerRef.current = ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: () => `+=${steps * window.innerHeight * 0.5}`,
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

      return () => {
        triggerRef.current?.kill();
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    syncListOverflow();
    el.addEventListener("scroll", syncListOverflow, { passive: true });
    const ro = new ResizeObserver(syncListOverflow);
    ro.observe(el);
    window.addEventListener("resize", syncListOverflow);
    return () => {
      el.removeEventListener("scroll", syncListOverflow);
      ro.disconnect();
      window.removeEventListener("resize", syncListOverflow);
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

    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (
      !desktop ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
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
    requestAnimationFrame(syncListOverflow);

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
      {/* Mobile: normal document flow. Desktop: pinned full-viewport slider. */}
      <div
        ref={pinRef}
        className="mx-auto flex w-full max-w-300 flex-col px-5 py-16 sm:px-8 sm:py-20 lg:h-svh lg:justify-center lg:py-8"
        style={{
          paddingTop:
            "max(4rem, var(--header-offset, 0.75rem))",
        }}
      >
        <div data-reveal className="relative z-10 max-w-2xl shrink-0">
          <p className="text-xs font-medium tracking-[0.2em] text-foreground/65 uppercase dark:text-brand">
            Services
          </p>
          <h2 className="mt-2 font-heading text-[clamp(1.7rem,4vw,2.8rem)] leading-[1.05] font-semibold text-foreground">
            Seven ways we help brands grow.
          </h2>
          <div data-line className="lime-rule mt-4 h-1 w-24 origin-left" />
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            <span className="lg:hidden">Tap a service to see what&apos;s included.</span>
            <span className="hidden lg:inline">
              Scroll to slide through each service — image and copy animate in.
            </span>
          </p>
        </div>

        <div className="relative z-10 mt-8 flex flex-col gap-8 lg:mt-6 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-8">
          <div className="relative min-h-0 order-2 lg:order-1">
            {canUp ? (
              <button
                type="button"
                aria-label="Scroll services up"
                onClick={() => scrollListBy(-1)}
                className="absolute top-0 right-0 z-10 hidden size-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:bg-secondary lg:inline-flex"
              >
                <ChevronUp className="size-4" />
              </button>
            ) : null}

            <div
              ref={listRef}
              className="no-scrollbar divide-y divide-border border-y border-border lg:max-h-[min(52vh,440px)] lg:overflow-y-auto lg:pr-1"
            >
              {site.services.map((service, i) => (
                <button
                  key={service.id}
                  id={service.id}
                  type="button"
                  data-service-id={service.id}
                  onClick={() => goTo(i, true)}
                  className={cn(
                    "flex w-full items-start gap-4 border-l-2 py-4 pl-3 text-left transition-colors sm:py-5",
                    index === i
                      ? "border-brand text-foreground"
                      : "border-transparent text-foreground/70 hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "pt-1 font-mono text-xs",
                      index === i
                        ? "text-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block font-heading text-lg font-semibold tracking-tight text-inherit sm:text-xl md:text-2xl">
                    {service.title}
                  </span>
                </button>
              ))}
            </div>

            {canDown ? (
              <button
                type="button"
                aria-label="Scroll services down"
                onClick={() => scrollListBy(1)}
                className="absolute right-0 bottom-0 z-10 hidden size-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:bg-secondary lg:inline-flex"
              >
                <ChevronDown className="size-4" />
              </button>
            ) : null}
          </div>

          {current ? (
            <div className="order-1 overflow-hidden border border-border bg-card text-card-foreground shadow-[0_18px_50px_rgba(15,23,42,0.08)] lg:order-2 dark:border-white/12 dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
                <div
                  ref={imageRef}
                  className="relative aspect-[16/10] bg-muted lg:aspect-auto lg:min-h-70 lg:h-full"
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

                <div ref={panelRef} className="p-5 sm:p-6 lg:p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Icon className="size-5 text-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p
                        data-panel-item
                        className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase"
                      >
                        Included work
                      </p>
                      <h3 className="mt-1 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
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
                        <div className="flex items-center gap-3 border-b border-border py-3 text-sm text-foreground last:border-b-0">
                          <Icon className="size-4 shrink-0 text-foreground/65" />
                          <span className="font-medium">{item}</span>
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
