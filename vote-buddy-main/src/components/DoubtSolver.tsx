import { FAQS } from "@/data/electionContent";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const DoubtSolver = () => {
  return (
    <div className="rounded-3xl border bg-gradient-card p-6 shadow-card">
      <h3 className="text-xl font-bold">Doubt Solver</h3>
      <p className="mb-4 text-sm text-muted-foreground">
        Common questions — answered in simple words
      </p>
      <Accordion type="single" collapsible className="space-y-2">
        {FAQS.map((f, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="overflow-hidden rounded-xl border bg-card px-4"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <HelpCircle className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-semibold">{f.q}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pl-8 text-sm leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
