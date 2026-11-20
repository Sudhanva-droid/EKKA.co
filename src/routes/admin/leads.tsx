import { useCallback, useEffect, useState, useMemo } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Filter,
  Globe,
  Inbox,
  LoaderCircle,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Save,
  User,
} from "lucide-react";
import { getAdminLeads, updateAdminLead } from "@/lib/ikka.functions";
import { leadStatuses, type LeadStatus } from "@/lib/ikka-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Spade, IkkaLogo } from "@/components/ikka/site";
import type { Tables } from "@/integrations/supabase/types";

const getSupabase = async () => (await import("@/integrations/supabase/client")).supabase;

type Lead = Tables<"project_leads">;

export const Route = createFileRoute("/admin/leads")({
  head: () => ({
    meta: [
      { title: "Lead Management — ekka Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLeadsDashboard,
});

function AdminLeadsDashboard() {
  const navigate = useNavigate();
  const fetchLeads = useServerFn(getAdminLeads);
  const mutateLead = useServerFn(updateAdminLead);

  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string>("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, contacted: 0, qualified: 0, won: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState<Record<string, string>>({});
  const [editStatus, setEditStatus] = useState<Record<string, LeadStatus>>({});
  const [saveSuccessId, setSaveSuccessId] = useState<string | null>(null);

  // Load leads
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = await getSupabase();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) {
        navigate({ to: "/admin/sign-in" });
        return;
      }
      setUserEmail(session.user.email || "Admin");

      const res = await fetchLeads();
      setLeads(res.leads);
      setCounts(res.counts);

      // Initialize edit state
      const initialNotes: Record<string, string> = {};
      const initialStatus: Record<string, LeadStatus> = {};
      res.leads.forEach((l) => {
        initialNotes[l.id] = l.admin_notes || "";
        initialStatus[l.id] = (l.status as LeadStatus) || "new";
      });
      setEditNotes(initialNotes);
      setEditStatus(initialStatus);
    } catch (err) {
      console.error("Failed to load admin leads:", err);
      navigate({ to: "/admin/sign-in" });
    } finally {
      setLoading(false);
    }
  }, [fetchLeads, navigate]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleSignOut() {
    const supabase = await getSupabase();
    await supabase.auth.signOut();
    navigate({ to: "/admin/sign-in" });
  }

  async function handleSaveLead(id: string) {
    setUpdatingId(id);
    setSaveSuccessId(null);
    try {
      const status = editStatus[id] || "new";
      const adminNotes = editNotes[id] || "";
      const res = await mutateLead({ data: { id, status, adminNotes } });
      if (res.ok) {
        setSaveSuccessId(id);
        setTimeout(() => setSaveSuccessId(null), 3000);
        // Update local state
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status, admin_notes: adminNotes } : l)),
        );
      }
    } catch (err) {
      console.error("Failed to update lead:", err);
    } finally {
      setUpdatingId(null);
    }
  }

  // Filtered leads
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      if (!matchesStatus) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const nameMatch = lead.name.toLowerCase().includes(q);
      const emailMatch = lead.email.toLowerCase().includes(q);
      const companyMatch = lead.company?.toLowerCase().includes(q) || false;
      const detailsMatch = lead.project_details.toLowerCase().includes(q);
      const serviceMatch = lead.services.some((s) => s.toLowerCase().includes(q));

      return nameMatch || emailMatch || companyMatch || detailsMatch || serviceMatch;
    });
  }, [leads, statusFilter, searchQuery]);

  // Export CSV
  function exportToCsv() {
    const headers = [
      "ID",
      "Date",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Website",
      "Services",
      "Budget",
      "Timeline",
      "Status",
      "Marketing Opt-in",
      "Details",
      "Admin Notes",
    ];

    const rows = filteredLeads.map((l) => [
      l.id,
      new Date(l.created_at).toISOString(),
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email.replace(/"/g, '""')}"`,
      `"${(l.phone || "").replace(/"/g, '""')}"`,
      `"${(l.company || "").replace(/"/g, '""')}"`,
      `"${(l.website_url || "").replace(/"/g, '""')}"`,
      `"${l.services.join(", ")}"`,
      `"${(l.budget_range || "").replace(/"/g, '""')}"`,
      `"${(l.project_timeline || "").replace(/"/g, '""')}"`,
      l.status,
      l.consent_to_marketing ? "Yes" : "No",
      `"${l.project_details.replace(/"/g, '""')}"`,
      `"${(l.admin_notes || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `ekka_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "contacted":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "qualified":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "won":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "lost":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      case "archived":
        return "bg-neutral-500/10 text-neutral-400 border-neutral-500/20";
      default:
        return "bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] border-[var(--ikka-line)]";
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      {/* Top Header */}
      <header className="bg-[var(--ikka-surface)] border-b border-[var(--ikka-line)] sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 group font-extrabold tracking-tight text-[var(--ikka-ink)] text-xl"
              aria-label="ekka Home"
            >
              <Spade className="w-6 h-6 text-[var(--ikka-accent)] transition-transform duration-200 group-hover:scale-105" />
              <span className="inline-flex items-center">
                <IkkaLogo className="h-5.5 w-auto text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors duration-200" />
                <span className="sr-only">IKKA</span>
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-[var(--ikka-surface-muted)] text-[var(--ikka-muted)] font-mono font-semibold ml-1 border border-[var(--ikka-line)]">
                Admin
              </span>
            </Link>

            <Link
              to="/"
              className="text-xs font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] inline-flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to website
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-[var(--ikka-muted)] hidden sm:inline">
              Signed in as <strong className="text-[var(--ikka-ink)]">{userEmail}</strong>
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="rounded-full text-xs font-semibold border-[var(--ikka-line)] hover:bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)]"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full px-6 py-10 flex-1">
        {/* KPI Counter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          <div className="bg-[var(--ikka-surface)] p-5 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
            <span className="text-xs font-semibold text-[var(--ikka-muted)] uppercase tracking-wider block mb-1">
              Total Enquiries
            </span>
            <span className="text-3xl font-extrabold text-[var(--ikka-ink)]">{counts.total}</span>
          </div>

          <div className="bg-[var(--ikka-surface)] p-5 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider block mb-1">
              New Leads
            </span>
            <span className="text-3xl font-extrabold text-blue-500">{counts.new}</span>
          </div>

          <div className="bg-[var(--ikka-surface)] p-5 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
            <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider block mb-1">
              Contacted
            </span>
            <span className="text-3xl font-extrabold text-amber-500">{counts.contacted}</span>
          </div>

          <div className="bg-[var(--ikka-surface)] p-5 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
            <span className="text-xs font-semibold text-purple-500 uppercase tracking-wider block mb-1">
              Qualified
            </span>
            <span className="text-3xl font-extrabold text-purple-500">{counts.qualified}</span>
          </div>

          <div className="bg-[var(--ikka-surface)] p-5 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
            <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider block mb-1">
              Won
            </span>
            <span className="text-3xl font-extrabold text-emerald-500">{counts.won}</span>
          </div>
        </div>

        {/* Filter & Action Toolbar */}
        <div className="bg-[var(--ikka-surface)] p-4 sm:p-6 rounded-2xl border border-[var(--ikka-line)] shadow-sm mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--ikka-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search leads by name, email, company, or scope..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 rounded-xl text-xs sm:text-sm bg-[var(--ikka-surface-muted)] border-[var(--ikka-line)] text-[var(--ikka-ink)]"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[var(--ikka-muted)] shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 rounded-xl px-3 text-xs sm:text-sm bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] font-medium text-[var(--ikka-ink)] outline-none"
              >
                <option value="all">All statuses ({leads.length})</option>
                {leadStatuses.map((st) => (
                  <option key={st} value={st}>
                    {st.charAt(0).toUpperCase() + st.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => void loadData()}
              disabled={loading}
              className="rounded-xl text-xs font-semibold border-[var(--ikka-line)] text-[var(--ikka-ink)] hover:bg-[var(--ikka-surface-muted)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />{" "}
              Refresh
            </Button>

            <Button
              size="sm"
              onClick={exportToCsv}
              disabled={filteredLeads.length === 0}
              className="rounded-xl text-xs font-semibold bg-[var(--ikka-accent)] hover:bg-[var(--ikka-accent)]/90 text-white"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" /> Export CSV ({filteredLeads.length})
            </Button>
          </div>
        </div>

        {/* Leads Feed */}
        {loading ? (
          <div className="py-24 text-center">
            <LoaderCircle className="w-8 h-8 animate-spin mx-auto text-[var(--ikka-muted)] mb-3" />
            <p className="text-sm text-[var(--ikka-muted)] font-medium">
              Loading enquiries from Cloud...
            </p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="bg-[var(--ikka-surface)] rounded-3xl p-16 text-center border border-[var(--ikka-line)] shadow-sm max-w-xl mx-auto my-12">
            <Inbox className="w-12 h-12 text-[var(--ikka-muted)] mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[var(--ikka-ink)] mb-1">No enquiries found</h3>
            <p className="text-xs text-[var(--ikka-muted)] mb-6">
              {searchQuery || statusFilter !== "all"
                ? "Try clearing your search or status filter."
                : "New submissions through the contact form will appear here automatically."}
            </p>
            {(searchQuery || statusFilter !== "all") && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
                className="rounded-full text-xs font-semibold border-[var(--ikka-line)] text-[var(--ikka-ink)]"
              >
                Reset filters
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredLeads.map((lead) => (
              <article
                key={lead.id}
                className="bg-[var(--ikka-surface)] rounded-2xl p-6 sm:p-8 border border-[var(--ikka-line)] shadow-sm space-y-6 transition-[border-color,box-shadow] hover:border-[var(--ikka-accent)]"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--ikka-line)]">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ikka-ink)] flex items-center gap-2">
                        <User className="w-4 h-4 text-[var(--ikka-muted)]" />
                        {lead.name}
                      </h3>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                          lead.status,
                        )}`}
                      >
                        {lead.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ikka-muted)]">
                      <span className="flex items-center gap-1 text-[var(--ikka-ink)] font-medium">
                        <Mail className="w-3.5 h-3.5 text-[var(--ikka-muted)]" /> {lead.email}
                      </span>
                      {lead.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-[var(--ikka-muted)]" /> {lead.phone}
                        </span>
                      )}
                      {lead.company && (
                        <span className="font-semibold text-[var(--ikka-ink)]">
                          · {lead.company}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-auto text-xs text-[var(--ikka-muted)]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(lead.created_at).toLocaleDateString()} at{" "}
                      {new Date(lead.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                {/* Project Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[var(--ikka-muted)]">
                  <div className="space-y-2">
                    <span className="font-bold text-[var(--ikka-muted)] uppercase tracking-widest text-[10px]">
                      Required Services
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {lead.services && lead.services.length > 0 ? (
                        lead.services.map((srv) => (
                          <span
                            key={srv}
                            className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] font-medium text-[var(--ikka-ink)]"
                          >
                            {srv}
                          </span>
                        ))
                      ) : (
                        <span className="text-[var(--ikka-muted)] italic">
                          No specific service selected
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="font-bold text-[var(--ikka-muted)] uppercase tracking-widest text-[10px]">
                      Timeline & Budget
                    </span>
                    <p className="text-[var(--ikka-ink)] font-medium">
                      Budget:{" "}
                      <span className="font-semibold">{lead.budget_range || "Not specified"}</span>
                    </p>
                    <p className="text-[var(--ikka-ink)] font-medium">
                      Timeline:{" "}
                      <span className="font-semibold">
                        {lead.project_timeline || "Not specified"}
                      </span>
                    </p>
                    {lead.website_url && (
                      <a
                        href={lead.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ikka-accent)] underline font-semibold flex items-center gap-1 pt-1"
                      >
                        <Globe className="w-3.5 h-3.5" /> {lead.website_url}{" "}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-1">
                    <span className="font-bold text-[var(--ikka-muted)] uppercase tracking-widest text-[10px]">
                      Consent & Origin
                    </span>
                    <p className="text-[var(--ikka-ink)]">
                      Source: {lead.lead_source || "Website enquiry"}
                    </p>
                    <p className="text-[var(--ikka-ink)]">
                      Marketing Opt-in:{" "}
                      <strong
                        className={
                          lead.consent_to_marketing
                            ? "text-emerald-500"
                            : "text-[var(--ikka-muted)]"
                        }
                      >
                        {lead.consent_to_marketing ? "Yes" : "No"}
                      </strong>
                    </p>
                  </div>
                </div>

                {/* Brief Message */}
                <div className="p-4 rounded-xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ikka-muted)] block mb-1">
                    Project Message
                  </span>
                  <p className="text-xs sm:text-sm text-[var(--ikka-ink)] leading-relaxed whitespace-pre-wrap font-normal">
                    {lead.project_details}
                  </p>
                </div>

                {/* Status Update & Internal Notes Area */}
                <div className="pt-4 border-t border-[var(--ikka-line)] flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 bg-[var(--ikka-surface-muted)]/50 p-4 rounded-xl border border-[var(--ikka-line)]">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <Label
                        htmlFor={`status-${lead.id}`}
                        className="text-xs font-semibold text-[var(--ikka-ink)]"
                      >
                        Status:
                      </Label>
                      <select
                        id={`status-${lead.id}`}
                        value={editStatus[lead.id] || lead.status}
                        onChange={(e) =>
                          setEditStatus((prev) => ({
                            ...prev,
                            [lead.id]: e.target.value as LeadStatus,
                          }))
                        }
                        className="h-8 rounded-lg px-2 text-xs font-semibold bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-[var(--ikka-ink)]"
                      >
                        {leadStatuses.map((st) => (
                          <option key={st} value={st}>
                            {st.charAt(0).toUpperCase() + st.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor={`notes-${lead.id}`}
                        className="text-[11px] font-semibold text-[var(--ikka-muted)]"
                      >
                        Internal Admin Notes:
                      </Label>
                      <Textarea
                        id={`notes-${lead.id}`}
                        rows={2}
                        placeholder="Add private team notes, meeting outcomes, or next actions..."
                        value={editNotes[lead.id] ?? ""}
                        onChange={(e) =>
                          setEditNotes((prev) => ({
                            ...prev,
                            [lead.id]: e.target.value,
                          }))
                        }
                        className="text-xs bg-[var(--ikka-surface)] rounded-lg border-[var(--ikka-line)] text-[var(--ikka-ink)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {saveSuccessId === lead.id && (
                      <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Saved!
                      </span>
                    )}
                    <Button
                      size="sm"
                      onClick={() => handleSaveLead(lead.id)}
                      disabled={updatingId === lead.id}
                      className="rounded-full px-5 text-xs font-semibold bg-[var(--ikka-accent)] hover:bg-[var(--ikka-accent)]/90 text-white"
                    >
                      {updatingId === lead.id ? (
                        <>
                          <LoaderCircle className="w-3.5 h-3.5 animate-spin mr-1.5" /> Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5 mr-1.5" /> Save changes
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
