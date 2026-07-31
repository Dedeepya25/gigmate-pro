import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { platforms, workCategories } from "@/lib/mock-data";

export const Route = createFileRoute("/add-work")({
  head: () => ({
    meta: [
      { title: "Add Work — GigShield" },
      {
        name: "description",
        content: "Log a completed gig in seconds: category, platform, hours and earnings.",
      },
      { property: "og:title", content: "Add Work — GigShield" },
      {
        property: "og:description",
        content: "Log a completed gig in seconds: category, platform, hours and earnings.",
      },
    ],
  }),
  component: AddWorkPage,
});

function AddWorkPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    // TODO: persist the work entry to Supabase (table: jobs).
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success("Work saved successfully");
    navigate({ to: "/history" });
  };

  return (
    <AppShell title="Add Work" subtitle="Tell us what you worked on today.">
      <SectionCard>
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Work Category</Label>
              <Select name="category" required defaultValue="Delivery">
                <SelectTrigger className="h-12 w-full rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {workCategories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select name="platform" required defaultValue="Swiggy">
                <SelectTrigger className="h-12 w-full rounded-xl">
                  <SelectValue placeholder="Select platform" />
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
              <Label htmlFor="role">Role (optional)</Label>
              <Input id="role" name="role" placeholder="Food delivery" className="h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hours">Hours Worked</Label>
              <Input
                id="hours"
                name="hours"
                type="number"
                step="0.5"
                min="0"
                required
                placeholder="6"
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount Earned (₹)</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                min="0"
                required
                placeholder="820"
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="distance">Distance in km (optional)</Label>
              <Input
                id="distance"
                name="distance"
                type="number"
                min="0"
                placeholder="42"
                className="h-12 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              name="notes"
              rows={4}
              placeholder="Anything you want to remember about today?"
              className="rounded-2xl"
            />
          </div>

          <Button type="submit" disabled={saving} className="h-12 w-full rounded-xl text-base">
            {saving ? "Saving..." : "Save Work"}
          </Button>
        </form>
      </SectionCard>
    </AppShell>
  );
}