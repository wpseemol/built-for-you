"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!ready || !root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1px)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 48,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const kids = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
          gsap.from(kids, {
            y: 40,
            autoAlpha: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: group,
              start: "top 80%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "top 55%",
                scrub: true,
              },
            }
          );
        });

        const scrubTitle = root.current?.querySelector<HTMLElement>("[data-scrub-title]");
        if (scrubTitle) {
          gsap.fromTo(
            scrubTitle,
            { y: 60, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scrubTitle,
                start: "top 90%",
                end: "top 45%",
                scrub: true,
              },
            }
          );
        }

        const workPin = root.current?.querySelector<HTMLElement>("[data-work-pin]");
        const workTrack = root.current?.querySelector<HTMLElement>("[data-work-track]");
        if (workPin && workTrack && window.innerWidth >= 900) {
          const getScroll = () =>
            Math.max(0, workTrack.scrollWidth - workPin.clientWidth);

          gsap.to(workTrack, {
            x: () => -getScroll(),
            ease: "none",
            scrollTrigger: {
              trigger: workPin,
              start: "top top",
              end: () => `+=${getScroll()}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }

        const processPin = root.current?.querySelector<HTMLElement>("[data-process-pin]");
        const processSteps = Array.from(
          root.current?.querySelectorAll<HTMLElement>("[data-process-step]") ?? []
        );
        if (processPin && processSteps.length && window.innerWidth >= 900) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: processPin,
              start: "top top",
              end: () => `+=${processSteps.length * 70}%`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });

          processSteps.forEach((step, i) => {
            if (i === 0) return;
            const prev = processSteps[i - 1];
            tl.fromTo(
              step,
              { autoAlpha: 0.25, y: 28 },
              { autoAlpha: 1, y: 0, duration: 1 },
              i * 0.65
            );
            if (prev) {
              tl.to(prev, { autoAlpha: 0.35, duration: 0.6 }, i * 0.65);
            }
          });
        }

        const marquee = root.current?.querySelector<HTMLElement>("[data-marquee-track]");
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

        const counterEls = root.current?.querySelectorAll<HTMLElement>("[data-count]");
        counterEls?.forEach((el) => {
          const target = Number(el.dataset.count || 0);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toString();
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [ready]);

  return (
    <div ref={root} className="flex min-h-full flex-1 flex-col">
      {children}
    </div>
  );
}
