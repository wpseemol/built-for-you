import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-animate="fade-up"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions? We’ve got answers.
          </h2>
          <Button
            nativeButton={false}
            render={<a href="#contact" />}
            className="h-10 w-fit rounded-md"
          >
            Contact us
          </Button>
        </div>
        <div data-animate="fade-up" className="mt-10">
          <Accordion className="w-full border-t border-border">
            {site.faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-border">
                <AccordionTrigger className="py-5 text-left text-base hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
