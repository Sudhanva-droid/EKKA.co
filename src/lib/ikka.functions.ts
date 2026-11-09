import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { budgetRanges, contactServices, leadStatuses, timelines } from "./ikka-data";

const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  websiteUrl: z.string().trim().max(2048).optional().default(""),
  services: z
    .array(
      z
        .string()
        .refine((value) => contactServices.includes(value as (typeof contactServices)[number])),
    )
    .max(contactServices.length),
  budgetRange: z
    .string()
    .refine(
      (value) => value === "" || budgetRanges.includes(value as (typeof budgetRanges)[number]),
    ),
  timeline: z
    .string()
    .refine((value) => value === "" || timelines.includes(value as (typeof timelines)[number])),
  projectDetails: z.string().trim().min(10).max(5000),
  consentToContact: z.literal(true),
  consentToMarketing: z.boolean().default(false),
  leadSource: z.string().trim().max(160).optional().default("Website enquiry"),
  faxOnly: z.string().max(300).optional().default(""),
});

function getPublicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Cloud is unavailable");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const submitProjectLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.faxOnly.trim()) return { ok: true };
    try {
      const { error } = await getPublicClient()
        .from("project_leads")
        .insert({
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          company: data.company || null,
          website_url: data.websiteUrl || null,
          services: data.services,
          budget_range: data.budgetRange || null,
          project_timeline: data.timeline || null,
          project_details: data.projectDetails,
          lead_source: data.leadSource || "Website enquiry",
          consent_to_contact: data.consentToContact,
          consent_to_marketing: data.consentToMarketing,
        });
      return { ok: !error };
    } catch {
      return { ok: false };
    }
  });

export const getAdminLeads = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !allowed) throw new Error("Not authorized");

    const [leadsResult, totalResult, newResult, contactedResult, qualifiedResult, wonResult] =
      await Promise.all([
        context.supabase
          .from("project_leads")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(500),
        context.supabase.from("project_leads").select("id", { count: "exact", head: true }),
        context.supabase
          .from("project_leads")
          .select("id", { count: "exact", head: true })
          .eq("status", "new"),
        context.supabase
          .from("project_leads")
          .select("id", { count: "exact", head: true })
          .eq("status", "contacted"),
        context.supabase
          .from("project_leads")
          .select("id", { count: "exact", head: true })
          .eq("status", "qualified"),
        context.supabase
          .from("project_leads")
          .select("id", { count: "exact", head: true })
          .eq("status", "won"),
      ]);
    if (leadsResult.error) throw new Error("Unable to load enquiries");
    return {
      leads: leadsResult.data ?? [],
      counts: {
        total: totalResult.count ?? 0,
        new: newResult.count ?? 0,
        contacted: contactedResult.count ?? 0,
        qualified: qualifiedResult.count ?? 0,
        won: wonResult.count ?? 0,
      },
    };
  });

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(leadStatuses),
  adminNotes: z.string().max(10000),
});

export const updateAdminLead = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => updateSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !allowed) return { ok: false };
    const { error } = await context.supabase
      .from("project_leads")
      .update({ status: data.status, admin_notes: data.adminNotes })
      .eq("id", data.id);
    return { ok: !error };
  });
