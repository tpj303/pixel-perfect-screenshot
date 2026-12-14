import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Scissors, UserRound, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { pageMeta, signupOptions } from "@/lib/barberly";
import woman from "@/assets/hero-woman.asset.json";
export const Route = createFileRoute("/login")({
  head: () => ({
    meta: pageMeta("Login — Barberly", "Sign in or join Barberly as a customer or barber."),
  }),
  component: Login,
});
function Login() {
  const navigate = Route.useNavigate();
  const [signup, setSignup] = useState(false);
  const [role, setRole] = useState<"customer" | "shop">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = signup
        ? await supabase.auth.signUp({
            email,
            password,
            options: signupOptions(role, window.location.origin),
          })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) {
        setError(result.error.message);
        return;
      }
      if (result.data.session) {
        await navigate({ to: "/barbers" });
      } else {
        setMessage("Check your email to confirm your account before signing in.");
      }
    } catch {
      setError("We couldn’t connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-page">
      <div className="auth-side">
        <img
          src={woman.url}
          alt="Beautifully styled waves"
          width={1152}
          height={1440}
          fetchPriority="high"
        />
        <Link to="/" className="wordmark auth-wordmark">
          Barberly.
        </Link>
        <div className="auth-photo-copy">
          <span className="eyebrow">YOUR NEXT GOOD HAIR DAY</span>
          <h2>
            A little change.
            <br />A whole new <em>you.</em>
          </h2>
        </div>
      </div>
      <section className="auth-form-side">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Barberly
        </Link>
        <div className="auth-form-wrap">
          <span className="auth-icon">
            <Scissors size={28} strokeWidth={1.4} />
          </span>
          <span className="section-kicker">GOOD HAIR STARTS HERE</span>
          <h1>{signup ? "Find your people." : "Welcome back."}</h1>
          <p>
            {signup
              ? "Your next chapter looks good on you."
              : "Your next great hair day is waiting."}
          </p>
          <div className="auth-mode" role="tablist" aria-label="Account access">
            <button
              role="tab"
              aria-selected={!signup}
              onClick={() => {
                setSignup(false);
                setError("");
                setMessage("");
              }}
            >
              Sign In
            </button>
            <button
              role="tab"
              aria-selected={signup}
              onClick={() => {
                setSignup(true);
                setError("");
                setMessage("");
              }}
            >
              Sign Up
            </button>
          </div>
          <form onSubmit={submit}>
            {signup && (
              <div className="role-tabs" role="tablist" aria-label="Choose account type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === "customer"}
                  onClick={() => setRole("customer")}
                >
                  <UserRound size={16} />
                  Customer
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === "shop"}
                  onClick={() => setRole("shop")}
                >
                  <Scissors size={16} />
                  Barber
                </button>
              </div>
            )}
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={show ? "text" : "password"}
                autoComplete={signup ? "new-password" : "current-password"}
                placeholder={signup ? "At least 6 characters" : "Enter your password"}
                minLength={signup ? 6 : undefined}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {message && <p role="status">{message}</p>}
            <button className="button-dark auth-submit" disabled={busy}>
              {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
              <ArrowUpRight size={18} />
            </button>
          </form>
          <p className="auth-bottom">
            {signup ? "Already part of Barberly?" : "New around here?"}{" "}
            <button
              onClick={() => {
                setSignup(!signup);
                setError("");
              }}
            >
              {signup ? "Sign in" : "Create an account"}
            </button>
          </p>
        </div>
        <span className="auth-copyright">© 2026 Barberly</span>
      </section>
    </main>
  );
}
