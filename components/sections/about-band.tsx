import { Button } from "@/components/ui/button";

export function AboutBand() {
  return (
    <section className="bg-ink py-16 text-background sm:py-20 dark:bg-[#0c0f16]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-16">
        <h2
          data-animate="fade-up"
          className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Innovative technology solutions, without the agency fluff.
        </h2>
        <div data-animate="fade-up">
          <p className="text-sm leading-relaxed text-background/70 sm:text-base">
            Built For You is a compact team of strategists, designers, and
            engineers. We ship websites, products, and growth systems that feel
            considered — and perform under real traffic.
          </p>
          <Button
            nativeButton={false}
            render={<a href="#about" />}
            className="mt-6 h-10 rounded-md bg-brand text-brand-foreground hover:bg-brand/90"
          >
            More about us
          </Button>
        </div>
      </div>
    </section>
  );
}
