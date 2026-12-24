"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Sources — Waste Collection Record
          </h1>
          <p className="text-sm text-slate-600">
            Har entry ki detail: khana kahan se aaya, kitna aaya, kab aaya aur
            kis category mein gaya.
          </p>
        </div>
        <Link
          href="/add"
          className="inline-flex items-center justify-center rounded-xl bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#14532d]"
        >
          + Waste Add Karo
        </Link>
      </div>

      {/* Filters & Search */}
      <section className="rounded-2xl border border-[#bbf7d0] bg-white p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="search"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Naam se Search
            </label>
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Source ya area likhein..."
              className="w-full rounded-xl border border-emerald-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
            />
          </div>

          <div>
            <label
              htmlFor="typeFilter"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Source Type Filter
            </label>
            <select
              id="typeFilter"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as "all" | SourceType)
              }
              className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
            >
              <option value="all">Sab Source Types</option>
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
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Area Filter
            </label>
            <select
              id="areaFilter"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
            >
              <option value="all">Sab Karachi Areas</option>
              {availableAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-50 pt-3 text-xs text-slate-600">
          <span>
            Dikhayi ja rahi entries:{" "}
            <strong className="text-[#15803d]">
              {filteredEntries.length}
            </strong>{" "}
            • Total Weight:{" "}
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
              className="font-semibold text-[#15803d] hover:underline"
            >
              Filters Clear Karein
            </button>
          )}
        </div>
      </section>

      {/* Entries List */}
      <section className="rounded-2xl border border-[#bbf7d0] bg-white p-4 shadow-sm sm:p-5">
        {filteredEntries.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Is filter ya search ke mutabiq koi entry nahi mili.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-emerald-100 text-xs uppercase text-slate-500">
                  <th className="py-2.5 pr-4">Kahan se Aaya (Source)</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Area</th>
                  <th className="py-2.5 pr-4">Kitna (kg)</th>
                  <th className="py-2.5 pr-4">Kab Aaya &amp; Umar</th>
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5">Volunteer Confirm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-50">
                {filteredEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-emerald-50/40">
                    <td className="py-3 pr-4 font-semibold text-slate-900">
                      {entry.sourceName}
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      {SOURCE_TYPE_LABELS[entry.sourceType]}
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{entry.area}</td>
                    <td className="py-3 pr-4 font-bold text-[#15803d]">
                      {entry.kg} kg
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      <div>{formatDateTime(entry.dateTime)}</div>
                      <div className="text-slate-400">
                        {entry.ageHours} hrs purana
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          entry.category === "category1"
                            ? "bg-emerald-100 text-[#14532d]"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {entry.category === "category1"
                          ? "Cat 1 • Animal Feed"
                          : "Cat 2 • Biogas & Khaad"}
                      </span>
                    </td>
                    <td className="py-3">
                      {entry.weightConfirmed ? (
                        <span className="text-xs font-semibold text-[#15803d]">
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-rose-600">
                          No (Pending)
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
