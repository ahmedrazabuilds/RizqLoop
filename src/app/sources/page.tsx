"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Building2,
  Flame,
  Medal,
  PlusCircle,
  Search,
  Trophy,
  Wheat,
  X,
  XCircle,
} from "lucide-react";
import { AnimatedNumber, PageTransition } from "@/components/MotionPrimitives";
import {
  getSourceLeaderboard,
  SourceLeaderboardRow,
} from "@/lib/calculations";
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

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow-100 text-yellow-700 ring-1 ring-yellow-300">
        <Trophy className="h-4 w-4" />
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600 ring-1 ring-slate-300">
        <Medal className="h-4 w-4" />
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700 ring-1 ring-amber-300">
        <Medal className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-[#15803d]">
      #{rank}
    </span>
  );
}

export default function SourcesPage() {
  const entries = useWasteEntries();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | SourceType>("all");
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [selectedSourceName, setSelectedSourceName] = useState<string | null>(
    null
  );

  const leaderboard = useMemo(() => getSourceLeaderboard(entries), [entries]);
  const topSource = leaderboard[0] ?? null;

  const selectedSource: SourceLeaderboardRow | null = useMemo(() => {
    if (!selectedSourceName) return null;
    return (
      leaderboard.find(
        (s) => s.sourceName.toLowerCase() === selectedSourceName.toLowerCase()
      ) ?? null
    );
  }, [leaderboard, selectedSourceName]);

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
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
              <Building2 className="h-6 w-6 text-[#15803d]" />
              Sources &amp; Leaderboard
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Top Karachi contributors ranked by total waste diverted, plus
              searchable collection history.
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

        {/* Top Source Certificate / Award Card */}
        {topSource && (
          <section className="relative overflow-hidden rounded-3xl border-2 border-yellow-300/80 bg-gradient-to-br from-[#14532d] via-[#15803d] to-[#15a249] p-6 text-white shadow-lg">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-yellow-200 ring-1 ring-yellow-300/40">
                  <Award className="h-4 w-4 text-yellow-300" />
                  #1 Top Contributor Certificate • Karachi Pilot
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {topSource.sourceName}
                </h2>
                <p className="text-sm text-emerald-50/90">
                  {SOURCE_TYPE_LABELS[topSource.sourceType]} • {topSource.area}{" "}
                  • {topSource.entryCount}{" "}
                  {topSource.entryCount === 1 ? "delivery" : "deliveries"} logged
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="rounded-2xl bg-white/15 px-5 py-3 text-center ring-1 ring-white/20 backdrop-blur-xs">
                  <p className="text-[11px] font-semibold uppercase text-emerald-100">
                    Total Contributed
                  </p>
                  <p className="text-2xl font-extrabold text-white">
                    <AnimatedNumber value={topSource.totalKg} suffix=" kg" />
                  </p>
                </div>
                <div className="rounded-2xl bg-yellow-400/20 px-5 py-3 text-center ring-1 ring-yellow-300/35 backdrop-blur-xs">
                  <p className="text-[11px] font-semibold uppercase text-yellow-100">
                    Impact Points
                  </p>
                  <p className="text-2xl font-extrabold text-yellow-200">
                    <AnimatedNumber value={topSource.points} suffix=" pts" />
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Leaderboard Table */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Trophy className="h-5 w-5 text-yellow-600" />
                Contributor Leaderboard
              </h2>
              <p className="text-xs text-slate-500">
                Click any source row to inspect their full kg breakdown and
                delivery history. (1 pt/kg + 50 pts per confirmed weight)
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-emerald-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-3">Rank</th>
                  <th className="py-3 pr-4">Source</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Area</th>
                  <th className="py-3 pr-4 text-right">Deliveries</th>
                  <th className="py-3 pr-4 text-right">Total kg</th>
                  <th className="py-3 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboard.map((row, index) => {
                  const isSelected =
                    selectedSource?.sourceName.toLowerCase() ===
                    row.sourceName.toLowerCase();
                  return (
                    <tr
                      key={row.sourceName}
                      onClick={() =>
                        setSelectedSourceName(
                          isSelected ? null : row.sourceName
                        )
                      }
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-emerald-50"
                          : "hover:bg-emerald-50/50"
                      }`}
                    >
                      <td className="py-3 pr-3">
                        <RankBadge rank={index + 1} />
                      </td>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {row.sourceName}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {SOURCE_TYPE_LABELS[row.sourceType]}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">{row.area}</td>
                      <td className="py-3 pr-4 text-right text-slate-700">
                        {row.entryCount}
                      </td>
                      <td className="py-3 pr-4 text-right font-bold text-[#15803d]">
                        {row.totalKg.toLocaleString()} kg
                      </td>
                      <td className="py-3 text-right">
                        <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-[#14532d]">
                          {row.points.toLocaleString()} pts
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Expandable Selected Source Detail Panel */}
          <AnimatePresence>
            {selectedSource && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-5 rounded-2xl border border-[#86efac] bg-emerald-50/70 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#15803d]">
                      Source Detail Profile
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedSource.sourceName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {SOURCE_TYPE_LABELS[selectedSource.sourceType]} •{" "}
                      {selectedSource.area}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSourceName(null)}
                    aria-label="Close source details"
                    className="rounded-full bg-white p-1.5 text-slate-500 shadow-xs hover:text-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl bg-white p-3 shadow-xs">
                    <p className="text-[11px] text-slate-500">Total Weight</p>
                    <p className="text-lg font-extrabold text-[#15803d]">
                      {selectedSource.totalKg.toLocaleString()} kg
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 shadow-xs">
                    <p className="text-[11px] text-slate-500">Deliveries</p>
                    <p className="text-lg font-extrabold text-[#15803d]">
                      {selectedSource.entryCount} times
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 shadow-xs">
                    <p className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Wheat className="h-3.5 w-3.5 text-[#15803d]" />
                      Animal Feed
                    </p>
                    <p className="text-lg font-extrabold text-[#15803d]">
                      {selectedSource.animalFeedKg.toLocaleString()} kg
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 shadow-xs">
                    <p className="flex items-center gap-1 text-[11px] text-yellow-700">
                      <Flame className="h-3.5 w-3.5 text-yellow-600" />
                      Biogas &amp; Fertilizer
                    </p>
                    <p className="text-lg font-extrabold text-yellow-600">
                      {selectedSource.biogasKg.toLocaleString()} kg
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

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
          <h2 className="mb-3 text-base font-bold text-slate-900">
            All Waste Collection Entries
          </h2>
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
