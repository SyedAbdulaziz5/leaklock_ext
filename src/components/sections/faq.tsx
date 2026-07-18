import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/faq-data";

export function Faq() {
  return (
    <section id="faq" className="band-paper scroll-mt-14 section-pad">
      <Container className="max-w-[42rem]">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions developers ask." />
        </Reveal>

        <div className="mt-10 border-t border-paper-line sm:mt-12">
          <Accordion>
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={String(i)} className="border-paper-line">
                <AccordionTrigger className="py-4 text-[15px] font-medium tracking-[-0.01em] text-paper-ink sm:py-5">
                  <span className="flex gap-3">
                    <span className="font-mono shrink-0 text-[13px] text-paper-ink-soft/70">
                      Q{i + 1}
                    </span>
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pl-[2.1rem] text-[14px] leading-[1.65] text-paper-ink-soft sm:pb-5">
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
