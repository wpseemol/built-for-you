import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="section-max section-pad">
        <div data-reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-heading text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold">
            Questions before you inquire?
          </h2>
          <Accordion className="w-full border-t border-border">
            {site.faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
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
