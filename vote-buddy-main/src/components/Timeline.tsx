import { TIMELINE } from "@/data/electionContent";
import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export const Timeline = () => {
  const [current, setCurrent] = useState(2); // demo: campaign stage

  return (
    <div className="rounded-3xl border bg-gradient-card p-6 shadow-card">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">Election Timeline</h3>
          <p className="text-sm text-muted-foreground">Where are we in the election cycle?</p>
        </div>
        <div className="flex gap-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          >
            ←
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCurrent((c) => Math.min(TIMELINE.length - 1, c + 1))}
          >
            →
          </Button>
        </div>
      </div>

      <ol className="relative space-y-5">
        {TIMELINE.map((t, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={t.id} className="flex gap-4">
              <div className="relative flex flex-col items-center">
                <div
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl shadow-soft transition-smooth ${
                    done
                      ? "bg-success text-success-foreground"
                      : active
                      ? "bg-gradient-hero text-primary-foreground animate-pulse-glow"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {done ? <Check className="h-5 w-5" /> : t.emoji}
                </div>
                {i < TIMELINE.length - 1 && (
                  <div
                    className={`mt-1 w-0.5 flex-1 ${
                      done ? "bg-success" : "bg-border"
                    }`}
                    style={{ minHeight: 24 }}
                  />
                )}
              </div>
              <div className={`flex-1 pb-2 ${active ? "" : done ? "opacity-80" : "opacity-60"}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold">{t.label}</h4>
                  {active && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
                      You are here
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
