import { createFileRoute, useNavigate, Link, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Leaf, Mail, Lock, User as UserIcon, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>) => ({
    redirect: typeof s.redirect === "string" ? s.redirect : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in — ReLoop" },
      { name: "description", content: "Sign in to ReLoop to upload projects, save ideas, and track your circular impact." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const emailSchema = z.string().trim().email("Enter a valid email").max(255);
const passwordSchema = z.string().min(6, "At least 6 characters").max(72);
const nameSchema = z.string().trim().min(1, "Name required").max(60);

function AuthPage() {
  const nav = useNavigate();
  const search = useSearch({ from: "/auth" }) as { redirect?: string };
  const { user } = useAuth();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) {
    nav({ to: search.redirect ?? "/profile", replace: true });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const parsedEmail = emailSchema.parse(email);
      const parsedPw = passwordSchema.parse(password);

      if (mode === "up") {
        const parsedName = nameSchema.parse(name);

        const { data, error } = await supabase.auth.signUp({
          email: parsedEmail,
          password: parsedPw,
          options: {
            emailRedirectTo: window.location.origin,
            data: { display_name: parsedName },
          },
        });

        if (error) throw error;

        // Handle an email that may already belong to an existing account.
        if (data.user && (data.user.identities?.length ?? 0) === 0) {
          toast.error(
            "An account may already exist with this email. Try signing in using your original method, such as Google."
          );
          return;
        }

        // Email confirmation is required before the user can sign in.
        if (!data.session) {
          toast.success(
            "Account registration received! Please check your email and confirm your account before signing in."
          );
          return;
        }

        toast.success("Welcome to ReLoop!");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsedEmail,
          password: parsedPw,
        });

        if (error) throw error;

        toast.success("Signed in");
      }

      nav({ to: search.redirect ?? "/profile", replace: true });

    } catch (err) {
      const msg = err instanceof z.ZodError ? err.issues[0].message : err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  async function google() {
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      toast.error(result.error.message ?? "Google sign-in failed");
      return;
    }
    if (result.redirected) return;
    nav({ to: search.redirect ?? "/profile", replace: true });
  }

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-forest">
        <Leaf className="h-4 w-4" /> ReLoop
      </Link>
      <div className="mt-6 rounded-[2rem] bg-card border border-border/60 p-8 shadow-[var(--shadow-soft)]">
        <h1 className="font-display text-3xl text-forest">{mode === "in" ? "Welcome back" : "Start closing loops"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "in" ? "Sign in to your ReLoop account." : "Create an account to save ideas and share projects."}
        </p>

        <button
          onClick={google}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full border border-border bg-cream px-5 py-3 text-sm font-medium text-forest hover:bg-accent transition"
        >
          <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.8-6.8C35.6 2.5 30.2 0 24 0 14.7 0 6.7 5.4 2.8 13.3l7.9 6.1C12.5 13.8 17.8 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.5-.1-3-.4-4.5H24v9h12.6c-.5 3-2.3 5.6-4.9 7.3l7.6 5.9c4.4-4 7.2-10 7.2-17.7z" /><path fill="#FBBC05" d="M10.7 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-7.9-6.1C1 16.5 0 20.1 0 24s1 7.5 2.8 10.7l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 12-2.1 16-5.8l-7.6-5.9c-2.1 1.4-4.8 2.3-8.4 2.3-6.2 0-11.5-4.3-13.3-10.1l-7.9 6.1C6.7 42.6 14.7 48 24 48z" /></svg>
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex-1 h-px bg-border" /> or <span className="flex-1 h-px bg-border" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === "up" && (
            <label className="block">
              <span className="sr-only">Name</span>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Display name"
                  className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-3 text-sm outline-none focus:border-sage-deep"
                />
              </div>
            </label>
          )}
          <label className="block">
            <span className="sr-only">Email</span>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-3 text-sm outline-none focus:border-sage-deep"
              />
            </div>
          </label>
          <label className="block">
            <span className="sr-only">Password</span>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                placeholder="Password"
                className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-3 text-sm outline-none focus:border-sage-deep"
              />
            </div>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest text-cream py-3 text-sm font-medium hover:bg-forest/90 disabled:opacity-50"
          >
            {loading ? "…" : mode === "in" ? "Sign in" : "Create account"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {mode === "in" ? "New to ReLoop? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "in" ? "up" : "in")}
            className="text-forest font-medium hover:underline"
          >
            {mode === "in" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
