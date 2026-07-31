import { createFileRoute } from "@tanstack/react-router";
import { PiggyBank, Sparkles } from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { StatCard } from "@/components/common/StatCard";
import { Progress } from "@/components/ui/progress";
import { savingsSuggestion } from "@/lib/ai";
import { formatINR, savings } from "@/lib/mock-data";

export const Route = createFileRoute("/savings")({
  head: () => ({
    meta: [
      { title: "Savings — GigShield" },
      {
        name: "description",
        content: "Track your savings goal and get simple AI suggestions to reach it faster.",
      },
      { property: "og:title", content: "Savings — GigShield" },
      {
        property: "og:description",
        content: "Track your savings goal and get simple AI suggestions to reach it faster.",
      },
    ],
  }),
  component: SavingsPage,
});

function SavingsPage() {
  const percent = Math.round((savings.current / savings.goal) * 100);
  const remaining = savings.goal - savings.current;

  return (
    <AppShell title="My Savings" subtitle="Build your future, one step at a time.">
      <div className="space-y-5">
        <SectionCard>
          <div className="flex items-start gap-4">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <PiggyBank className="size-6" />
            </span>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Your Goal</p>
              <p className="text-lg font-bold tracking-tight">{savings.goalName}</p>
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between gap-3">
            <p className="text-3xl font-bold tracking-tight">
              {formatINR(savings.current)}
              <span className="text-base font-medium text-muted-foreground">
                {" "}
                / {formatINR(savings.goal)}
              </span>
            </p>
            <p className="text-sm font-semibold text-primary">{percent}%</p>
          </div>
          <Progress value={percent} className="mt-3 h-2.5" />
          <p className="mt-2 text-sm text-muted-foreground">
            You need {formatINR(remaining)} more to reach your goal.
          </p>
        </SectionCard>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Current Savings" value={formatINR(savings.current)} />
          <StatCard label="Goal Amount" value={formatINR(savings.goal)} />
          <StatCard label="Remaining" value={formatINR(remaining)} />
        </div>

        <SectionCard className="bg-success-soft">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
              <Sparkles className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-semibold tracking-tight">AI Suggestion</h2>
              <p className="mt-1 text-sm text-muted-foreground">{savingsSuggestion}</p>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}