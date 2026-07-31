import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, Plus, Smile, Target, Wallet } from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/common/StatCard";
import { SectionCard } from "@/components/common/SectionCard";
import { EarningsChart } from "@/components/common/EarningsChart";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { aiInsight } from "@/lib/ai";
import { formatINR, savings, user, weeklyEarnings } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GigShield — Earnings & Safety for Gig Workers" },
      {
        name: "description",
        content:
          "Track daily earnings, savings goals, fair pay and safety in one simple app made for gig workers.",
      },
      { property: "og:title", content: "GigShield — Earnings & Safety for Gig Workers" },
      {
        property: "og:description",
        content:
          "Track daily earnings, savings goals, fair pay and safety in one simple app made for gig workers.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const percent = Math.round((savings.current / savings.goal) * 100);
  const firstName = user.name.split(" ")[0];

  return (
    <AppShell title={`Hi, ${firstName} 👋`} subtitle="Good morning! Let's make today productive.">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Today's Earnings"
            value={formatINR(820)}
            hint="+ ₹120 from yesterday"
            icon={Wallet}
            tone="primary"
          />
          <StatCard label="Today's Status" value="😊 Good" icon={Smile} tone="success">
            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              <p>
                Fair Pay: <span className="font-semibold text-success">Good</span>
              </p>
              <p>
                Fatigue: <span className="font-semibold text-success">Low</span>
              </p>
            </div>
          </StatCard>
          <StatCard
            label="Savings Goal"
            value={`${percent}%`}
            hint={`${formatINR(savings.current)} of ${formatINR(savings.goal)}`}
            icon={Target}
            tone="warning"
            className="sm:col-span-2 lg:col-span-1"
          >
            <Progress value={percent} className="mt-3 h-2" />
          </StatCard>
        </div>

        <SectionCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold tracking-tight">Add your work</h2>
            <p className="text-sm text-muted-foreground">
              Keep tracking to get better AI insights.
            </p>
          </div>
          <Button asChild className="h-12 w-full rounded-xl px-6 text-base sm:w-auto">
            <Link to="/add-work">
              <Plus className="size-5" /> Add Work
            </Link>
          </Button>
        </SectionCard>

        <div className="grid gap-4 lg:grid-cols-5">
          <SectionCard className="lg:col-span-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-warning-soft text-warning">
              <Lightbulb className="size-5" />
            </div>
            <h2 className="mt-3 text-base font-semibold tracking-tight">AI Insight for You</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{aiInsight}</p>
          </SectionCard>

          <SectionCard
            title="This Week's Earnings"
            description={formatINR(4620)}
            className="lg:col-span-3"
          >
            <EarningsChart data={weeklyEarnings} />
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
