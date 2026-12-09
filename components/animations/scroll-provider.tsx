"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Prefer class toggles over long-lived inline styles so React re-renders
 * (theme, services active state, etc.) do not trip hydration / DOM mismatch warnings.
 */
export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => el.classList.add("is-inview"),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        ScrollTrigger.create({
          trigger: group,
          start: "top 82%",
          once: true,
          onEnter: () => {
            group.classList.add("is-inview");
            group
              .querySelectorAll<HTMLElement>("[data-reveal-item]")
              .forEach((item, i) => {
                item.style.transitionDelay = `${i * 70}ms`;
                item.classList.add("is-inview");
              });
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => el.classList.add("is-inview"),
        });
      });

      const scrubTitle =
        root.current?.querySelector<HTMLElement>("[data-scrub-title]");
      if (scrubTitle) {
        gsap.fromTo(
          scrubTitle,
          { y: 40, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scrubTitle,
              start: "top 90%",
              end: "top 50%",
              scrub: true,
            },
          }
        );
      }

      const marquee =
        root.current?.querySelector<HTMLElement>("[data-marquee-track]");
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          ease: "none",
          duration: 22,
          repeat: -1,
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -15,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      root.current
        ?.querySelectorAll<HTMLElement>("[data-count]")
        .forEach((el) => {
          const target = Number(el.dataset.count || 0);
          const obj = { val: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(obj, {
                val: target,
                duration: 1.4,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = Math.round(obj.val).toString();
                },
              });
            },
          });
        });
    }, root);

    return () => ctx.revert();
  }, [ready]);

  return (
    <div ref={root} className="flex min-h-full flex-1 flex-col">
      {children}
    </div>
  );
}
