import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/faq-data";

export function Faq() {
  return (
    <section id="faq" className="section-rule scroll-mt-[4.5rem] section-pad">
      <Container className="max-w-[40rem]">
        <SectionHeading eyebrow="FAQ" title="Questions developers ask." />

        <div className="surface mt-10 overflow-hidden rounded-[12px] px-1.5 sm:mt-12 sm:px-2">
          <Accordion>
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={String(i)}
                className="border-border/60 px-3 sm:px-3.5"
              >
                <AccordionTrigger className="py-3.5 text-[14px] font-medium tracking-[-0.012em] hover:no-underline sm:py-4 sm:text-[15px]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-3.5 text-[14px] leading-[1.65] text-muted-foreground sm:pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
