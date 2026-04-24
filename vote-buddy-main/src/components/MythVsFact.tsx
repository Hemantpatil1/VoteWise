import { MYTHS } from "@/data/electionContent";
import { X, Check } from "lucide-react";

export const MythVsFact = () => {
  return (
    <div className="rounded-3xl border bg-gradient-card p-6 shadow-card">
      <h3 className="text-xl font-bold">Myth vs Fact</h3>
      <p className="mb-4 text-sm text-muted-foreground">
        Common misunderstandings — busted!
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {MYTHS.map((m, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border bg-card shadow-soft"
          >
            <div className="flex items-start gap-2 border-b border-destructive/20 bg-destructive/5 p-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-destructive text-destructive-foreground">
                <X className="h-3.5 w-3.5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-destructive">
                  Myth
                </div>
                <p className="text-sm">{m.myth}</p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success text-success-foreground">
                <Check className="h-3.5 w-3.5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-success">
                  Fact
                </div>
                <p className="text-sm">{m.fact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
