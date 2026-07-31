import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/AuthLayout";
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