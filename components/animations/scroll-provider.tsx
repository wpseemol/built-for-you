"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-animate='fade-up']").forEach((el) => {
        gsap.from(el, {
          y: 32,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='stagger']").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-animate-child]");
        gsap.from(items, {
          y: 24,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: group,
            start: "top 82%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });

      const track = root.current?.querySelector<HTMLElement>("[data-marquee-track]");
      if (track) {
        gsap.to(track, {
          xPercent: -50,
          ease: "none",
          duration: 28,
          repeat: -1,
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -12,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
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
