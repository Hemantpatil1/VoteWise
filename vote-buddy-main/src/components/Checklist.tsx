import { CHECKLIST_ITEMS } from "@/data/electionContent";
import { useChecklist } from "@/hooks/useChecklist";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy } from "lucide-react";

export const Checklist = () => {
  const ids = CHECKLIST_ITEMS.map((i) => i.id);
  const { checked, toggle, reset, completed, total, score } = useChecklist(ids);

  const message =
    score === 100
      ? "🎉 Shabaash! You are 100% ready to vote!"
      : score >= 70
      ? "Almost there! Just a little more 💪"
      : score >= 40
      ? "Good start! Keep ticking 👍"
      : "Let's get you ready, step by step 🌱";

  return (
    <div className="rounded-3xl border bg-gradient-card p-6 shadow-card">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">Voter Readiness Checklist</h3>
          <p className="text-sm text-muted-foreground">Tick as you complete each step</p>
        </div>
        <Button size="sm" variant="ghost" onClick={reset} aria-label="Reset checklist">
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* Score */}
      <div className="mb-5 rounded-2xl bg-gradient-hero p-4 text-primary-foreground shadow-soft">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            <span className="text-sm font-semibold">Readiness Score</span>
          </div>
          <span className="text-2xl font-extrabold">{score}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-background/25">
          <div
            className="h-full rounded-full bg-background transition-all duration-700"
            style={{ width: `${score}%` }}
          />
        </div>
        <p className="mt-2 text-xs opacity-95">
          {completed} of {total} done — {message}
        </p>
      </div>

      <ul className="space-y-2">
        {CHECKLIST_ITEMS.map((item) => {
          const isOn = !!checked[item.id];
          return (
            <li key={item.id}>
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-smooth hover:border-primary/40 ${
                  isOn ? "border-success/40 bg-success/5" : "bg-card"
                }`}
              >
                <Checkbox
                  checked={isOn}
                  onCheckedChange={() => toggle(item.id)}
                  className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                />
                <span className="text-xl">{item.emoji}</span>
                <span
                  className={`flex-1 text-sm font-medium ${
                    isOn ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {item.label}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
