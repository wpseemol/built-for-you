"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export function WorksSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 900) return;

    const ctx = gsap.context(() => {
      const getScroll = () =>
        Math.max(0, track.scrollWidth - pin.clientWidth);

      gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${getScroll()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, pin);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="bg-charcoal text-paper">
      <div className="section-max section-pad pt-20 sm:pt-24">
        <div
          data-reveal
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-brand uppercase">
              Featured work
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,4.5vw,3.2rem)] font-semibold">
              Portfolio that proves the craft.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-paper/55">
            Design, video, branding, UI/UX, and API projects — scroll sideways on
            desktop.
          </p>
        </div>
      </div>

      <div
        ref={pinRef}
        className="relative mt-10 overflow-hidden pb-16 sm:pb-20"
      >
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-5 sm:gap-5 sm:px-8 lg:px-10"
        >
          {site.works.map((work, i) => (
            <article
              key={work.title}
              className={`relative h-[58vh] w-[min(78vw,420px)] shrink-0 overflow-hidden rounded-sm border border-white/10 ${work.tone}`}
            >
              <div
                data-parallax="-12"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(182,243,74,0.18),transparent_55%)]"
              />
              <div className="absolute inset-0 grid-noise opacity-30" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[11px] tracking-wider text-brand uppercase">
                  {String(i + 1).padStart(2, "0")} · {work.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
                  {work.title}
                </h3>
                <p className="mt-2 text-sm text-paper/60">{work.result}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
