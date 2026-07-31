import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, HandHelping, Info, ShieldAlert, Siren, Wallet } from "lucide-react";
import { useState } from "react";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { GeneratedDocCard } from "@/components/common/GeneratedDocCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { generateUnsafeReport } from "@/lib/ai";

export const Route = createFileRoute("/unsafe-report")({
  head: () => ({
    meta: [
      { title: "Report Unsafe Work — GigShield" },
      {
        name: "description",
        content: "Report unsafe pay, harassment, accidents or scams confidentially in a few taps.",
      },
      { property: "og:title", content: "Report Unsafe Work — GigShield" },
      {
        property: "og:description",
        content: "Report unsafe pay, harassment, accidents or scams confidentially in a few taps.",
      },
    ],
  }),
  component: UnsafeReportPage,
});

const issues = [
  { label: "Unsafe Pay", icon: Wallet, tone: "bg-success-soft text-success" },
  { label: "Harassment", icon: HandHelping, tone: "bg-destructive-soft text-destructive" },
  { label: "Accident", icon: AlertTriangle, tone: "bg-warning-soft text-warning" },
  { label: "Scam / Fraud", icon: ShieldAlert, tone: "bg-primary-soft text-primary" },
  { label: "Threat / Violence", icon: Siren, tone: "bg-destructive-soft text-destructive" },
  { label: "Other", icon: Info, tone: "bg-secondary text-muted-foreground" },
];

function UnsafeReportPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selected) return;
    setLoading(true);
    setResult(null);
    setSelected(null);
    // TODO: swap the placeholder for a Groq-powered server function.
    const text = await generateUnsafeReport({ issue: selected, location, description });
    setResult(text);
    setLoading(false);
  };

  return (
    <AppShell title="Report Unsafe Work" subtitle="Your safety matters. Report now.">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {issues.map((issue) => (
            <button
              key={issue.label}
              type="button"
              onClick={() => {
                setSelected(issue.label);
                setResult(null);
              }}
              className="flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-hover"
            >
              <span
                className={`flex size-14 items-center justify-center rounded-2xl ${issue.tone}`}
              >
                <issue.icon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{issue.label}</span>
            </button>
          ))}
        </div>

        <p className="rounded-2xl bg-success-soft px-4 py-3 text-center text-xs font-medium text-success">
          Your report is 100% confidential and helps build a safer community.
        </p>

        {loading ? (
          <SectionCard title="AI Generated Unsafe Report">
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full" />
              ))}
            </div>
          </SectionCard>
        ) : null}

        {result ? (
          <GeneratedDocCard
            title="AI Generated Unsafe Report"
            content={result}
            filename="gigshield-unsafe-report.txt"
          />
        ) : null}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="rounded-3xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selected}</DialogTitle>
            <DialogDescription>
              Share a few details so we can write your report.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                required
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Koramangala, Bengaluru"
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="incident">Description</Label>
              <Textarea
                id="incident"
                required
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Tell us what happened."
                className="rounded-2xl"
              />
            </div>
            <Button type="submit" className="h-12 w-full rounded-xl text-base">
              Generate Report
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}