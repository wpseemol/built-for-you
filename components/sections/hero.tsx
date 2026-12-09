"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { buttonVariants } from "@/components/ui/button";
import { images, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tween: gsap.core.Tween | undefined;
    const id = requestAnimationFrame(() => {
      tween = gsap.from("[data-hero-copy] > *", {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.to("[data-hero-float]", {
        y: -10,
        duration: 3.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    });
    return () => {
      cancelAnimationFrame(id);
      tween?.kill();
      gsap.set("[data-hero-copy] > *", { clearProps: "all" });
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-white dark:bg-black"
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-16 lg:pb-24">
        <div data-hero-copy className="max-w-[640px]">
          <h1 className="font-heading text-[clamp(2.15rem,4.6vw,3.65rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-foreground">
            {site.hero.headline}
          </h1>

          <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {site.name} is a creative digital agency blending design, video,
            marketing, and technology to help brands grow —{" "}
            <span className="text-foreground/80">{site.tagline}</span>
          </p>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-foreground px-6 text-[14px] text-background hover:bg-foreground/90"
              )}
            >
              Schedule a Call With Us
            </a>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {images.avatars.map((src) => (
                  <span
                    key={src}
                    className="relative size-9 overflow-hidden rounded-full border-2 border-white dark:border-background"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Image
                    src={images.clutch}
                    alt="Clutch"
                    width={54}
                    height={18}
                    className="h-4 w-auto object-contain"
                  />
                  <span className="text-sm font-semibold text-foreground">
                    4.9 Rated
                  </span>
                  <span className="flex gap-0.5 text-[#e11d48]" aria-hidden>
                    {"★★★★★".split("").map((star, i) => (
                      <span key={i} className="text-[11px] leading-none">
                        {star}
                      </span>
                    ))}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Trusted by growing brands
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#services"
              className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              Explore Services
            </a>
            <span className="text-muted-foreground">·</span>
            <a
              href="#work"
              className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              View Portfolio
            </a>
            <span className="text-muted-foreground">·</span>
            <a
              href="#contact"
              className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              Get a Quote
            </a>
          </div>
        </div>

        <div className="relative lg:justify-self-end lg:w-full lg:max-w-[540px]">
          <div
            data-hero-float
            className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-[#eef2f8] dark:bg-[#151710]"
          >
            <Image
              src={images.heroVisual}
              alt="UI/UX design work by Built for You"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 540px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
