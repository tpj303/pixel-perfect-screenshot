import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
export function useSession() {
  const location = useRouterState({ select: (state) => state.location.href });
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setSession(data.session);
    });
    return () => {
      active = false;
    };
  }, [location]);
  return session;
}
