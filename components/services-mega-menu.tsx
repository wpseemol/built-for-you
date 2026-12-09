"use client";

import Image from "next/image";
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

const linkIcons: Record<string, LucideIcon> = {
  "Graphic Design": PenTool,
  "Video Production & Editing": Clapperboard,
  "Branding & Brand Identity": Palette,
  "UI/UX Design": Brush,
  "Mobile App Development": Smartphone,
  "API Development & Integration": Code2,
  "Digital Marketing": Megaphone,
  "Social Media Marketing": Megaphone,
  "SEO & Marketing Strategy": Megaphone,
  "Campaign Management": Megaphone,
};

type ServicesMegaMenuProps = {
  onNavigate?: () => void;
  className?: string;
};

export function ServicesMegaMenu({
  onNavigate,
  className,
}: ServicesMegaMenuProps) {
  return (
    <div
      className={cn(
        "border-t border-border bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:bg-card",
        className
      )}
    >
      <div className="mx-auto grid max-w-[1200px] gap-0 lg:grid-cols-[1fr_1fr_1fr_0.85fr]">
        {site.megaMenu.map((group, index) => (
          <div
            key={group.id}
            className={cn(
              "p-6 sm:p-7",
              index < site.megaMenu.length - 1 &&
                "lg:border-r lg:border-border"
            )}
          >
            <div className="flex items-start gap-3">
              <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e8f0ff] p-2.5 dark:bg-white/10">
                {/* Local SVGs from public/images — keep unoptimized */}
                <Image
                  src={group.icon}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div>
                <p
                  className="text-xl font-semibold tracking-tight"
                  style={{
                    fontFamily: "var(--font-serif), ui-serif, Georgia, serif",
                  }}
                >
                  {group.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </div>

            <ul className="mt-5">
              {group.links.map((link) => {
                const Icon = linkIcons[link.label] ?? Megaphone;
                return (
                  <li key={`${group.id}-${link.label}`}>
                    <a
                      href={`#${link.id}`}
                      onClick={onNavigate}
                      className="group flex items-center gap-3 border-b border-border/80 py-3 text-sm text-foreground/85 transition-colors last:border-b-0 hover:text-[#2f6bff]"
                    >
                      <Icon className="size-4 shrink-0 text-foreground/55 transition-colors group-hover:text-[#2f6bff]" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="bg-[#f6f7f9] p-6 sm:p-7 dark:bg-white/5">
          <p className="font-heading text-2xl font-semibold tracking-tight">
            Still deciding?
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Every great product starts with a 30-minute call — packages or a
            custom quote for {site.markets}.
          </p>
          <a
            href="#contact"
            onClick={onNavigate}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-11 rounded-full bg-foreground px-5 text-background hover:bg-foreground/90"
            )}
          >
            Book a 30-minute call
          </a>
          <p className="mt-5 text-xs text-muted-foreground">
            Or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-2 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
