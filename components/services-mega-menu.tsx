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
        "border-t border-border bg-card text-card-foreground shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      <div className="mx-auto grid max-w-300 gap-0 lg:grid-cols-[1fr_1fr_1fr_0.9fr]">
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
              <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary p-2.5">
                <Image
                  src={group.icon}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="font-heading text-xl font-semibold tracking-tight text-foreground">
                  {group.title}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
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
                      className="group flex items-center gap-3 border-b border-border py-3.5 text-sm font-medium text-foreground transition-colors last:border-b-0 hover:text-foreground"
                    >
                      <Icon
                        className="size-4 shrink-0 text-foreground/70 transition-colors group-hover:text-foreground"
                        aria-hidden
                      />
                      <span className="leading-none">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="bg-secondary p-6 sm:p-7">
          <p className="font-heading text-2xl font-semibold tracking-tight text-foreground">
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
              "mt-6 h-11 rounded-full bg-foreground px-5 font-medium text-background hover:bg-foreground/90"
            )}
          >
            Book a 30-minute call
          </a>
          <p className="mt-5 text-sm text-foreground/75">
            Or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
