"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, PlusCircle, Search, XCircle } from "lucide-react";
import { PageTransition } from "@/components/MotionPrimitives";
import { SOURCE_TYPE_LABELS } from "@/lib/demoData";
import { useWasteEntries } from "@/lib/storage";
import { SourceType } from "@/lib/types";

function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SourcesPage() {
  const entries = useWasteEntries();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | SourceType>("all");
  const [areaFilter, setAreaFilter] = useState<string>("all");

  const availableAreas = useMemo(() => {
    const set = new Set(entries.map((e) => e.area));
    return Array.from(set).sort();
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (typeFilter !== "all" && entry.sourceType !== typeFilter) {
        return false;
      }
      if (areaFilter !== "all" && entry.area !== areaFilter) {
        return false;
      }
      if (
        q &&
        !entry.sourceName.toLowerCase().includes(q) &&
        !entry.area.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [entries, searchQuery, typeFilter, areaFilter]);

  const filteredTotalKg = useMemo(
    () => filteredEntries.reduce((sum, item) => sum + item.kg, 0),
    [filteredEntries]
  );

  const hasFilters =
    searchQuery.trim() !== "" || typeFilter !== "all" || areaFilter !== "all";

  return (
    <PageTransition routeKey="sources">
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
              <Building2 className="h-6 w-6 text-[#15803d]" />
              Waste Sources
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Complete log of Karachi contributors: where food came from,
              quantity, collection time, and processing stream.
            </p>
          </div>
          <Link
            href="/add"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532d]"
          >
            <PlusCircle className="h-4 w-4" />
            Give Waste
          </Link>
        </div>

        {/* Filters & Search */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="search"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Search by Name or Area
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  id="search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type source or area..."
                  className="w-full rounded-xl border border-emerald-200 py-2 pl-9 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="typeFilter"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Filter by Source Type
              </label>
              <select
                id="typeFilter"
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as "all" | SourceType)
                }
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              >
                <option value="all">All Source Types</option>
                {Object.entries(SOURCE_TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="areaFilter"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Filter by Area
              </label>
              <select
                id="areaFilter"
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              >
                <option value="all">All Karachi Areas</option>
                {availableAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-50 pt-3 text-xs text-slate-600">
            <span>
              Showing{" "}
              <strong className="text-[#15803d]">
                {filteredEntries.length}
              </strong>{" "}
              entries • Total Weight:{" "}
              <strong className="text-[#15803d]">
                {filteredTotalKg.toLocaleString()} kg
              </strong>
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setTypeFilter("all");
                  setAreaFilter("all");
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#15803d] hover:underline"
              >
                <XCircle className="h-3.5 w-3.5" />
                Clear Filters
              </button>
            )}
          </div>
        </section>

        {/* Entries Table */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No entries match the current search or filter criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-100 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Source</th>
                    <th className="py-3 pr-4">Type</th>
                    <th className="py-3 pr-4">Area</th>
                    <th className="py-3 pr-4">Weight</th>
                    <th className="py-3 pr-4">Collected &amp; Age</th>
                    <th className="py-3 pr-4">Processing Stream</th>
                    <th className="py-3">Volunteer Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="transition-colors hover:bg-emerald-50/40"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-slate-900">
                        {entry.sourceName}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-600">
                        {SOURCE_TYPE_LABELS[entry.sourceType]}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-700">
                        {entry.area}
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-[#15803d]">
                        {entry.kg} kg
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-slate-600">
                        <div>{formatDateTime(entry.dateTime)}</div>
                        <div className="text-slate-400">
                          {entry.ageHours} hrs old
                        </div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            entry.category === "category1"
                              ? "bg-emerald-100 text-[#14532d]"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {entry.category === "category1"
                            ? "Animal Feed"
                            : "Biogas & Fertilizer"}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            entry.weightConfirmed
                              ? "bg-emerald-50 text-[#15803d]"
                              : "bg-rose-50 text-rose-600"
                          }`}
                        >
                          {entry.weightConfirmed ? "Confirmed" : "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}
