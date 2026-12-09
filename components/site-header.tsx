"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ServicesMegaMenu } from "@/components/services-mega-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastY = useRef(0);

  const openServices = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const closeServices = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setServicesOpen(false);
  };

  useEffect(() => {
    lastY.current = window.scrollY;

    const setHeaderOffset = (isHidden: boolean) => {
      // Header is h-18 (4.5rem) + breathing room so services never sits under it
      document.documentElement.style.setProperty(
        "--header-offset",
        isHidden ? "0.75rem" : "6rem"
      );
    };
    setHeaderOffset(false);

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (y < 24) {
        setHidden(false);
        setHeaderOffset(false);
      } else if (delta > 6) {
        setHidden(true);
        setHeaderOffset(true);
        setServicesOpen(false);
      } else if (delta < -6) {
        setHidden(false);
        setHeaderOffset(false);
      }

      lastY.current = y;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeServices();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      const header = document.querySelector("header");
      if (header && target && !header.contains(target)) closeServices();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.style.removeProperty("--header-offset");
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md transition-transform duration-300 ease-out dark:border-white/10 dark:bg-black/90",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
      onMouseLeave={scheduleCloseServices}
    >
      <div className="relative mx-auto flex h-18 w-full max-w-300 items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center border border-foreground px-2.5 py-1.5"
          onMouseEnter={closeServices}
        >
          <span className="font-heading text-sm font-semibold tracking-tight lowercase">
            built for you
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1 text-sm font-medium transition-colors",
              servicesOpen
                ? "text-foreground"
                : "text-foreground/80 hover:text-foreground"
            )}
            aria-expanded={servicesOpen}
            aria-controls="services-mega-menu"
            onMouseEnter={openServices}
            onClick={openServices}
          >
            Services
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform",
                servicesOpen && "rotate-180"
              )}
            />
          </button>
          {site.nav
            .filter((item) => item.label !== "Services")
            .map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                onMouseEnter={closeServices}
              >
                {item.label}
              </a>
            ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden h-10 rounded-full bg-[#2f6bff] px-5 text-xs font-medium text-white hover:bg-[#2f6bff]/90 sm:inline-flex"
            )}
          >
            Contact Us
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,22rem)] overflow-y-auto"
            >
              <SheetHeader>
                <SheetTitle className="text-left font-heading lowercase">
                  built for you
                </SheetTitle>
              </SheetHeader>
              <div className="mt-4 px-2 pb-8">
                <p className="px-2 pb-2 text-xs tracking-wider text-muted-foreground uppercase">
                  Services
                </p>
                {site.megaMenu.map((group) => (
                  <div key={group.id} className="mb-4">
                    <p className="px-2 py-1 text-sm font-semibold">{group.title}</p>
                    {group.links.map((link) => (
                      <a
                        key={`${group.id}-${link.label}`}
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-md px-3 py-2 text-sm text-foreground/80 hover:bg-muted"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ))}
                <div className="my-3 h-px bg-border" />
                {site.nav
                  .filter((item) => item.label !== "Services")
                  .map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-base hover:bg-muted"
                    >
                      {item.label}
                    </a>
                  ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 block rounded-full bg-[#2f6bff] px-3 py-2.5 text-center text-sm font-medium text-white"
                >
                  Contact Us
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {servicesOpen ? (
        <div
          id="services-mega-menu"
          data-mega
          className="absolute inset-x-0 top-full z-50 hidden lg:block"
          onMouseEnter={openServices}
        >
          <ServicesMegaMenu onNavigate={closeServices} />
        </div>
      ) : null}
    </header>
  );
}
