import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/")({
  beforeLoad: async () => {
    const { supabase } = await import("@/integrations/supabase/client");
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) {
      throw redirect({ to: "/admin/sign-in" });
    }
    const { data: allowed } = await supabase.rpc("has_role", {
      _user_id: session.user.id,
      _role: "admin",
    });
    if (!allowed) {
      throw redirect({ to: "/admin/sign-in" });
    }
    throw redirect({ to: "/admin/leads" });
  },
  component: () => null,
});
