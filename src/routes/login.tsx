import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — GigShield" },
      {
        name: "description",
        content: "Log in to GigShield to track your gig earnings, savings and safety.",
      },
      { property: "og:title", content: "Login — GigShield" },
      {
        property: "og:description",
        content: "Log in to GigShield to track your gig earnings, savings and safety.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    // TODO: replace with Supabase auth.signInWithPassword
    await login(String(form.get("email")), String(form.get("password")));
    setLoading(false);
    toast.success("Welcome back!");
    navigate({ to: "/" });
  };

  return (
    <AuthLayout
      heading="Welcome back! 👋"
      subheading="Login to continue"
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-primary">
            Sign up
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="h-12 rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="h-12 rounded-xl"
          />
        </div>
        <button type="button" className="text-sm font-medium text-primary">
          Forgot password?
        </button>
        <Button type="submit" disabled={loading} className="h-12 w-full rounded-xl text-base">
          {loading ? "Logging in..." : "Login"}
        </Button>
        <Button asChild variant="outline" className="h-12 w-full rounded-xl text-base">
          <Link to="/signup">Create Account</Link>
        </Button>
      </form>
    </AuthLayout>
  );
}

export function AuthLayout({
  heading,
  subheading,
  children,
  footer,
}: {
  heading: string;
  subheading: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-card md:grid-cols-2">
        <div className="hidden flex-col justify-center gap-4 bg-primary-soft p-10 md:flex">
          <div className="flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <ShieldCheck className="size-5" />
            </span>
            <span className="text-2xl font-bold tracking-tight">GigShield</span>
          </div>
          <p className="text-lg font-semibold text-foreground">
            Your Safety. Your Earnings. Our Priority.
          </p>
          <p className="text-sm text-muted-foreground">
            Track every job, understand your pay, save towards your goals and stay safe — all
            in one simple app built for gig workers.
          </p>
        </div>
        <div className="p-7 sm:p-10">
          <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">{subheading}</p>
          {children}
          <div className="mt-6">{footer}</div>
        </div>
      </div>
    </div>
  );
}