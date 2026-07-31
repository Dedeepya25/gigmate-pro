import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, Mail, Phone, User as UserIcon } from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth";
import { user } from "@/lib/mock-data";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — GigShield" },
      {
        name: "description",
        content: "Manage your GigShield account details and sign out safely.",
      },
      { property: "og:title", content: "Profile — GigShield" },
      {
        property: "og:description",
        content: "Manage your GigShield account details and sign out safely.",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const navigate = useNavigate();

  const onLogout = async () => {
    // TODO: replace with Supabase auth.signOut
    await logout();
    toast.success("Logged out");
    navigate({ to: "/login" });
  };

  return (
    <AppShell title="Profile" subtitle="Your account details.">
      <div className="space-y-5">
        <SectionCard>
          <div className="flex items-center gap-4">
            <span className="flex size-16 items-center justify-center rounded-3xl bg-primary-soft text-primary">
              <UserIcon className="size-7" />
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight">{user.name}</p>
              <p className="text-sm text-muted-foreground">Gig Worker · Bengaluru</p>
            </div>
          </div>
          <dl className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
              <Mail className="size-[18px] text-muted-foreground" />
              <div>
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="text-sm font-medium">{user.email}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
              <Phone className="size-[18px] text-muted-foreground" />
              <div>
                <dt className="text-xs text-muted-foreground">Phone</dt>
                <dd className="text-sm font-medium">{user.phone}</dd>
              </div>
            </div>
          </dl>
        </SectionCard>

        <Button
          onClick={onLogout}
          variant="outline"
          className="h-12 w-full rounded-xl text-base text-destructive hover:text-destructive"
        >
          <LogOut className="size-5" /> Logout
        </Button>
      </div>
    </AppShell>
  );
}