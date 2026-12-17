import { NextResponse, type NextRequest } from "next/server";
import { getStaffSession } from "@/lib/auth/session";
import { leadQuery } from "@/lib/admin/queries";
import { leadStatusLabel, parseLeadFilters, toCsv, type LeadRow } from "@/lib/admin/leads";
import { budgetOptions, labelFor, serviceOptions, timelineOptions } from "@/lib/validation/contact";

/** CSV export of the current lead list filters. Administrators only. */
export async function GET(request: NextRequest) {
  const session = await getStaffSession();
  if (!session || session.role !== "admin") return new NextResponse("Not found", { status: 404 });

  const filters = parseLeadFilters(Object.fromEntries(request.nextUrl.searchParams));
  const { data, error } = await leadQuery(session.supabase, filters, "*").limit(5000);
  if (error) return new NextResponse("Export failed", { status: 500 });

  const rows = (data ?? []) as unknown as LeadRow[];
  const csv = toCsv(
    ["Received", "Name", "Email", "Company", "Website", "Country", "Service", "Budget", "Timeline", "Status", "Priority", "Estimated value", "Next follow-up", "Archived", "Description"],
    rows.map((l) => [
      l.created_at,
      l.full_name,
      l.email,
      l.company,
      l.website,
      l.country,
      labelFor(serviceOptions, l.service),
      l.budget_range ? labelFor(budgetOptions, l.budget_range) : "",
      l.timeline ? labelFor(timelineOptions, l.timeline) : "",
      leadStatusLabel[l.status],
      l.priority,
      l.estimated_value,
      l.next_follow_up,
      l.archived_at ? "yes" : "no",
      l.description,
    ]),
  );
  const stamp = new Date().toISOString().slice(0, 10);
  return new NextResponse(`\uFEFF${csv}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="vyron-leads-${stamp}.csv"`,
      "cache-control": "private, no-store",
    },
  });
}
