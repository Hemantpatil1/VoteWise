import { STEPS } from "@/data/electionContent";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const StepsGuide = () => {
  return (
    <div className="rounded-3xl border bg-gradient-card p-6 shadow-card">
      <h3 className="text-xl font-bold">Step-by-Step Voting Guide</h3>
      <p className="mb-4 text-sm text-muted-foreground">
        Tap any step to see simple instructions
      </p>
      <Accordion type="single" collapsible className="space-y-2">
        {STEPS.map((s, i) => (
          <AccordionItem
            key={s.id}
            value={s.id}
            className="overflow-hidden rounded-xl border bg-card px-4 data-[state=open]:border-primary/40"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-base font-bold text-primary">
                  {i + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2 text-base font-semibold">
                    <span>{s.emoji}</span>
                    {s.title}
                  </div>
                  <div className="text-xs font-normal text-muted-foreground">
                    {s.short}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="ml-12 list-disc space-y-1.5 text-sm leading-relaxed">
                {s.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
