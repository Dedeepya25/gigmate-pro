import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { AppShell } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";
import { formatINR, jobHistory, platforms } from "@/lib/mock-data";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Job History — GigShield" },
      {
        name: "description",
        content: "All your past gig work grouped by platform, with earnings and job counts.",
      },
      { property: "og:title", content: "Job History — GigShield" },
      {
        property: "og:description",
        content: "All your past gig work grouped by platform, with earnings and job counts.",
      },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const [open, setOpen] = useState<string | null>("swiggy");

  return (
    <AppShell title="Job History" subtitle="All your past work in one place.">
      <div className="space-y-3">
        {jobHistory.map((group) => {
          const platform = platforms.find((p) => p.id === group.platformId)!;
          const expanded = open === group.platformId;
          return (
            <div
              key={group.platformId}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-card"
            >
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : group.platformId)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/60"
              >
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-white"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.initials}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold">{platform.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {group.jobs.length} jobs
                  </span>
                </span>
                <span className="text-sm font-bold">{formatINR(group.total)}</span>
                <ChevronDown
                  className={cn(
                    "size-5 text-muted-foreground transition-transform",
                    expanded && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <ul className="divide-y divide-border border-t border-border">
                      {group.jobs.map((job) => (
                        <li
                          key={job.id}
                          className="flex items-center justify-between gap-3 px-5 py-3.5"
                        >
                          <div>
                            <p className="text-sm font-medium">{job.day}</p>
                            <p className="text-xs text-muted-foreground">
                              {job.role} · {job.hours} hrs
                            </p>
                          </div>
                          <p className="text-sm font-semibold">{formatINR(job.amount)}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
        <p className="rounded-2xl bg-primary-soft px-4 py-3 text-center text-xs font-medium text-primary">
          Tap on any platform to view your job history.
        </p>
      </div>
    </AppShell>
  );
}