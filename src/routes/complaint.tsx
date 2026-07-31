import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { GeneratedDocCard } from "@/components/common/GeneratedDocCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { generateComplaint } from "@/lib/ai";
import { complaintTypes, platforms } from "@/lib/mock-data";

export const Route = createFileRoute("/complaint")({
  head: () => ({
    meta: [
      { title: "Complaint Generator — GigShield" },
      {
        name: "description",
        content: "Turn your issue into a professional complaint letter you can send in minutes.",
      },
      { property: "og:title", content: "Complaint Generator — GigShield" },
      {
        property: "og:description",
        content: "Turn your issue into a professional complaint letter you can send in minutes.",
      },
    ],
  }),
  component: ComplaintPage,
});

function ComplaintPage() {
  const [platform, setPlatform] = useState("Swiggy");
  const [type, setType] = useState("Payment Issue");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    // TODO: swap the placeholder for a Groq-powered server function.
    const text = await generateComplaint({ platform, type, description, notes });
    setResult(text);
    setLoading(false);
  };

  return (
    <AppShell title="Complaint Generator" subtitle="Tell us what happened.">
      <div className="grid gap-5 lg:grid-cols-2">
        <SectionCard>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger className="h-12 w-full rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((p) => (
                    <SelectItem key={p.id} value={p.name}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Complaint Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="h-12 w-full rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {complaintTypes.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Describe the issue</Label>
              <Textarea
                id="description"
                required
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="I completed the order but did not receive the payment."
                className="rounded-2xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Additional details (optional)</Label>
              <Textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="The customer cancelled after delivery."
                className="rounded-2xl"
              />
            </div>
            <Button type="submit" disabled={loading} className="h-12 w-full rounded-xl text-base">
              {loading ? "Generating..." : "Generate Complaint"}
            </Button>
          </form>
        </SectionCard>

        {loading ? (
          <SectionCard title="AI Generated Complaint">
            <div className="space-y-3">
              {Array.from({ length: 7 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full" />
              ))}
              <Skeleton className="h-4 w-2/3" />
            </div>
          </SectionCard>
        ) : result ? (
          <GeneratedDocCard
            title="AI Generated Complaint"
            content={result}
            filename="gigshield-complaint.txt"
          />
        ) : (
          <SectionCard title="Complaint Preview">
            <p className="rounded-2xl bg-secondary p-6 text-center text-sm text-muted-foreground">
              Fill in the form and your professional complaint letter will appear here.
            </p>
          </SectionCard>
        )}
      </div>
    </AppShell>
  );
}