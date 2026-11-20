import { useState, type FormEvent, useEffect } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Info, LoaderCircle, Lock, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spade, IkkaLogo } from "@/components/ikka/site";

const getSupabase = async () => (await import("@/integrations/supabase/client")).supabase;

export const Route = createFileRoute("/admin/sign-in")({
  head: () => ({
    meta: [{ title: "Admin Sign In — ekka" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminSignInPage,
});

function AdminSignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // If already logged in as admin, redirect to leads
    async function checkExistingSession() {
      const supabase = await getSupabase();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) return;
      const { data: allowed } = await supabase.rpc("has_role", {
        _user_id: session.user.id,
        _role: "admin",
      });
      if (allowed) {
        navigate({ to: "/admin/leads" });
      }
    }
    void checkExistingSession();
  }, [navigate]);

  async function handleSignIn(e: FormEvent) {
    e.preventDefault();
    setErrorMessage("");
    setBusy(true);

    try {
      const supabase = await getSupabase();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setErrorMessage(error?.message || "Invalid email or password.");
        setBusy(false);
        return;
      }

      // Check admin role
      const { data: allowed, error: roleError } = await supabase.rpc("has_role", {
        _user_id: data.user.id,
        _role: "admin",
      });

      if (roleError || !allowed) {
        await supabase.auth.signOut();
        setErrorMessage("Access denied: This account does not possess the 'admin' role.");
        setBusy(false);
        return;
      }

      // Success -> navigate to /admin/leads
      await navigate({ to: "/admin/leads" });
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col justify-between p-6">
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 group font-bold tracking-tight text-[var(--ikka-ink)] text-lg"
          aria-label="ekka Home"
        >
          <Spade className="w-6 h-6 text-[var(--ikka-accent)] transition-transform duration-200 group-hover:scale-105" />
          <span className="inline-flex items-center">
            <IkkaLogo className="h-5 w-auto text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors duration-200" />
            <span className="sr-only">IKKA</span>
          </span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to website
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto my-auto py-12">
        <div className="bg-[var(--ikka-surface)] rounded-3xl p-8 md:p-10 border border-[var(--ikka-line)] shadow-xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[var(--ikka-surface-muted)] text-[var(--ikka-accent)] border border-[var(--ikka-line)] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
              Admin Portal
            </h1>
            <p className="text-xs text-[var(--ikka-muted)] mt-1">
              Sign in to review and manage project enquiries
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-email" className="text-xs font-semibold text-[var(--ikka-ink)]">
                Email address
              </Label>
              <Input
                id="admin-email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="h-11 rounded-xl bg-[var(--ikka-surface-muted)] border-[var(--ikka-line)] text-[var(--ikka-ink)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin-pass" className="text-xs font-semibold text-[var(--ikka-ink)]">
                Password
              </Label>
              <Input
                id="admin-pass"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="h-11 rounded-xl bg-[var(--ikka-surface-muted)] border-[var(--ikka-line)] text-[var(--ikka-ink)]"
              />
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={busy}
              className="w-full h-11 rounded-full bg-[var(--ikka-accent)] hover:bg-[var(--ikka-accent)]/90 text-white font-semibold text-sm transition-all mt-2"
            >
              {busy ? (
                <>
                  <LoaderCircle className="w-4 h-4 animate-spin mr-2" /> Authenticating...
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="w-4 h-4 ml-1.5" />
                </>
              )}
            </Button>
          </form>

          {/* Cloud Admin Account Notice */}
          <div className="mt-8 pt-6 border-t border-[var(--ikka-line)] flex items-start gap-3 bg-[var(--ikka-surface-muted)] p-3.5 rounded-xl text-xs text-[var(--ikka-muted)]">
            <Info className="w-4 h-4 text-[var(--ikka-accent)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Designated admin email:{" "}
              <strong className="text-[var(--ikka-ink)]">aakarsh1458@gmail.com</strong>. The account
              must be created in Cloud auth before signing in.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-[var(--ikka-muted)] py-4">
        © {new Date().getFullYear()} IKKA Studios. Internal admin area.
      </div>
    </div>
  );
}
