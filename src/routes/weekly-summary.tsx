import { createFileRoute } from "@tanstack/react-router";
import { Clock, Sparkles, TrendingUp, Briefcase } from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { StatCard } from "@/components/common/StatCard";
import { EarningsChart } from "@/components/common/EarningsChart";
import { weeklySummaryText } from "@/lib/ai";
import { formatINR, weeklyEarnings } from "@/lib/mock-data";

export const Route = createFileRoute("/weekly-summary")({
  head: () => ({
    meta: [
      { title: "Weekly Summary — GigShield" },
      {
        name: "description",
        content: "See how your week went: earnings, hours worked, jobs completed and AI tips.",
      },
      { property: "og:title", content: "Weekly Summary — GigShield" },
      {
        property: "og:description",
        content: "See how your week went: earnings, hours worked, jobs completed and AI tips.",
      },
    ],
  }),
  component: WeeklySummaryPage,
});

function WeeklySummaryPage() {
  return (
    <AppShell title="Weekly Summary" subtitle="Here's how your week went.">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Total Earnings"
            value={formatINR(4620)}
            hint="+ ₹320 from last week"
            icon={TrendingUp}
            tone="primary"
          />
          <StatCard
            label="Hours Worked"
            value="28.5 hrs"
            hint="+ 3.2 hrs from last week"
            icon={Clock}
          />
          <StatCard label="Jobs Completed" value="32" hint="+ 6 from last week" icon={Briefcase} />
        </div>

        <SectionCard title="Earnings Trend" description="Last 7 days">
          <EarningsChart data={weeklyEarnings} height={240} />
        </SectionCard>

        <SectionCard className="bg-primary-soft">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-semibold tracking-tight">AI Weekly Summary</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {weeklySummaryText}
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}