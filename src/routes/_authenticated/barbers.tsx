import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Scissors, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { pageMeta, accountPresentation } from "@/lib/barberly";
export const Route = createFileRoute("/_authenticated/barbers")({
  head: () => ({
    meta: pageMeta(
      "Your space — Barberly",
      "Your Barberly account. Great hair and new possibilities are coming soon.",
    ),
  }),
  component: Barbers,
});
function Barbers() {
  const { user, queryClient } = Route.useRouteContext();
  const navigate = Route.useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const account = accountPresentation(user.user_metadata["role"]);
  async function signout() {
    setBusy(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      setError("Could not sign out. Please try again.");
      setBusy(false);
      return;
    }
    await navigate({ to: "/login", replace: true });
  }
  return (
    <div className="account-page">
      <header className="site-header page-width">
        <Link to="/" className="wordmark">
          Barberly<span>.</span>
        </Link>
        <div className="account-header">
          <span>Hi {user.email}</span>
          {account.barber && <span className="barber-tag">barber</span>}
          <button className="button-outline" onClick={signout} disabled={busy}>
            {busy ? "Signing out…" : "Sign Out"}
          </button>
        </div>
      </header>
      <main className="coming-soon">
        <span className="auth-icon">
          <Scissors size={30} strokeWidth={1.3} />
        </span>
        <span className="eyebrow">
          {account.barber ? "FOR THE HANDS BEHIND THE STYLE" : "GOOD THINGS TAKE A LITTLE TIME"}
        </span>
        <h1>{account.title}</h1>
        <p>{account.message}</p>
        <span className="coming-pill">
          <span /> Next milestone · Coming soon
        </span>
        <Link to="/" className="text-link">
          Explore Barberly
          <ArrowUpRight size={16} />
        </Link>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
      </main>
      <footer className="page-width footer">
        <Link to="/" className="wordmark">
          Barberly.
        </Link>
        <span>© 2026 Barberly</span>
      </footer>
    </div>
  );
}
