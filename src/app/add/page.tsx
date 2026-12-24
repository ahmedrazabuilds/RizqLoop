"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Leaf,
  PlusCircle,
  ShieldCheck,
  Wheat,
  Zap,
} from "lucide-react";
import { AnimatedNumber, PageTransition } from "@/components/MotionPrimitives";
import { KARACHI_AREAS, SOURCE_TYPE_LABELS } from "@/lib/demoData";
import { saveWasteEntries, useBijliShare, useWasteEntries } from "@/lib/storage";
import { SourceType, WasteCategory, WasteEntry } from "@/lib/types";

function getLocalDateTimeDefault(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 16);
}

export default function GiveWastePage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();

  const [sourceName, setSourceName] = useState("");
  const [sourceType, setSourceType] = useState<SourceType>("restaurant");
  const [selectedArea, setSelectedArea] = useState<string>(KARACHI_AREAS[0]);
  const [customArea, setCustomArea] = useState("");
  const [kg, setKg] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [ageHours, setAgeHours] = useState("4");
  const [category, setCategory] = useState<WasteCategory>("category1");
  const [weightConfirmed, setWeightConfirmed] = useState<boolean>(true);
  const [error, setError] = useState("");
  const [savedEntry, setSavedEntry] = useState<WasteEntry | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDateTime((prev) => prev || getLocalDateTimeDefault());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const numericKg = Number(kg) || 0;
  const numericAge = Number(ageHours) || 0;
  const previewBiogas = category === "category2" ? (numericKg / 1000) * 100 : 0;
  const previewBijli = previewBiogas * (bijliShare / 100) * 1.8;
  const previewGas = previewBiogas * ((100 - bijliShare) / 100);
  const previewFertilizer = category === "category2" ? numericKg * 0.18 : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSavedEntry(null);

    const trimmedName = sourceName.trim();
    const finalArea =
      selectedArea === "Other" ? customArea.trim() : selectedArea;

    if (!trimmedName) {
      setError("Please enter the source name.");
      return;
    }
    if (!finalArea) {
      setError("Please enter the Karachi area name.");
      return;
    }
    if (!Number.isFinite(numericKg) || numericKg <= 0) {
      setError("Weight (kg) must be greater than 0.");
      return;
    }
    if (!Number.isFinite(numericAge) || numericAge < 0) {
      setError("Please enter a valid food age in hours.");
      return;
    }

    const newEntry: WasteEntry = {
      id: `entry-${Date.now()}`,
      sourceName: trimmedName,
      sourceType,
      area: finalArea,
      kg: Math.round(numericKg * 10) / 10,
      dateTime,
      ageHours: numericAge,
      category,
      weightConfirmed,
    };

    saveWasteEntries([newEntry, ...entries]);
    setSavedEntry(newEntry);
    setSourceName("");
    setKg("");
    setCustomArea("");
    setDateTime(getLocalDateTimeDefault());
  };

  return (
    <PageTransition routeKey="add">
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
              <PlusCircle className="h-6 w-6 text-[#15803d]" />
              Give Waste
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Log surplus or non-edible food from Karachi hotels, restaurants,
              wedding halls, markets, hostels, or households.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#bbf7d0] bg-white px-4 py-2 text-sm font-semibold text-[#15803d] shadow-xs transition hover:bg-emerald-50"
          >
            Back to Dashboard
          </Link>
        </div>

        {savedEntry && (
          <div className="rounded-2xl border border-[#86efac] bg-emerald-50 p-4 text-sm text-[#14532d] shadow-xs">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-5 w-5 text-[#15803d]" />
              Entry saved! ({savedEntry.sourceName} — {savedEntry.kg} kg,{" "}
              {savedEntry.area})
            </div>
            <p className="mt-1 text-xs text-emerald-800">
              Dashboard metrics, output pages, and Sources list have been
              updated automatically.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/"
                className="rounded-full bg-[#15803d] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#14532d]"
              >
                View Dashboard
              </Link>
              <Link
                href="/where-my-waste-went"
                className="rounded-full border border-[#86efac] bg-white px-4 py-1.5 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
              >
                Trace Where It Went
              </Link>
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-2"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sourceName"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Source Name *
                </label>
                <input
                  id="sourceName"
                  type="text"
                  required
                  value={sourceName}
                  onChange={(e) => setSourceName(e.target.value)}
                  placeholder="e.g., Pearl Continental, Student Biryani"
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label
                  htmlFor="sourceType"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Source Type *
                </label>
                <select
                  id="sourceType"
                  value={sourceType}
                  onChange={(e) => setSourceType(e.target.value as SourceType)}
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                >
                  {Object.entries(SOURCE_TYPE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="area"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Karachi Area *
                </label>
                <select
                  id="area"
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                >
                  {KARACHI_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                  <option value="Other">Other Area...</option>
                </select>
                {selectedArea === "Other" && (
                  <input
                    type="text"
                    value={customArea}
                    onChange={(e) => setCustomArea(e.target.value)}
                    placeholder="Enter area name (e.g., Tariq Road)"
                    className="mt-2 w-full rounded-xl border border-emerald-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#16a34a]"
                  />
                )}
              </div>

              <div>
                <label
                  htmlFor="kg"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Weight (kg) *
                </label>
                <input
                  id="kg"
                  type="number"
                  min="0.5"
                  step="0.5"
                  required
                  value={kg}
                  onChange={(e) => setKg(e.target.value)}
                  placeholder="e.g., 150"
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dateTime"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Collection Date &amp; Time *
                </label>
                <input
                  id="dateTime"
                  type="datetime-local"
                  required
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label
                  htmlFor="ageHours"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Food Age in Hours (Safety Check) *
                </label>
                <input
                  id="ageHours"
                  type="number"
                  min="0"
                  max="168"
                  required
                  value={ageHours}
                  onChange={(e) => setAgeHours(e.target.value)}
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                />
                <p
                  className={`mt-1 text-xs ${
                    numericAge > 6
                      ? "font-medium text-yellow-700"
                      : "text-slate-500"
                  }`}
                >
                  {numericAge > 6
                    ? "Safety Check: Food older than 6 hours should go to Biogas & Fertilizer."
                    : "Safety Check: Within 6 hours — suitable for Animal Feed or Biogas & Fertilizer."}
                </p>
              </div>
            </div>

            {/* Category Selection */}
            <div>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Processing Stream *
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    category === "category1"
                      ? "border-[#16a34a] bg-emerald-50 ring-2 ring-emerald-200"
                      : "border-slate-200 hover:border-emerald-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      value="category1"
                      checked={category === "category1"}
                      onChange={() => setCategory("category1")}
                      className="accent-[#16a34a]"
                    />
                    <span className="text-sm font-bold text-[#14532d]">
                      Animal Feed (food still fit to eat)
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    100% processed into livestock and poultry feed. Never
                    distributed for human consumption.
                  </p>
                </label>

                <label
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    category === "category2"
                      ? "border-yellow-500 bg-yellow-50/70 ring-2 ring-yellow-200"
                      : "border-slate-200 hover:border-yellow-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      value="category2"
                      checked={category === "category2"}
                      onChange={() => setCategory("category2")}
                      className="accent-yellow-600"
                    />
                    <span className="text-sm font-bold text-yellow-800">
                      Biogas &amp; Fertilizer (food not fit to eat)
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    Anaerobic digestion produces clean electricity, cooking gas,
                    and organic fertilizer.
                  </p>
                </label>
              </div>
            </div>

            {/* Volunteer Weight Confirmation */}
            <div className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Volunteer Weight Confirmation *
                  </p>
                  <p className="text-xs text-slate-600">
                    Has an on-site volunteer verified the exact weight?
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setWeightConfirmed(true)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    weightConfirmed
                      ? "bg-[#16a34a] text-white shadow-xs"
                      : "border border-slate-300 bg-white text-slate-600"
                  }`}
                >
                  Yes (Confirmed)
                </button>
                <button
                  type="button"
                  onClick={() => setWeightConfirmed(false)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    !weightConfirmed
                      ? "bg-rose-600 text-white shadow-xs"
                      : "border border-slate-300 bg-white text-slate-600"
                  }`}
                >
                  No (Pending)
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#15803d] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#14532d] active:scale-[0.99]"
            >
              Save Waste Entry
            </button>
          </form>

          {/* Live Estimate Preview Card */}
          <aside className="h-fit space-y-4 rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">
              Live Impact Preview
            </h2>
            <p className="text-xs text-slate-500">
              Estimated output generated from this single contribution:
            </p>

            {category === "category1" ? (
              <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Wheat className="h-4 w-4 text-[#15803d]" />
                  Animal Feed Output (100%)
                </div>
                <p className="mt-2 text-3xl font-extrabold text-[#15803d]">
                  <AnimatedNumber value={numericKg} decimals={1} suffix=" kg" />
                </p>
                <p className="mt-1.5 text-xs text-slate-600">
                  Sent directly to cattle and poultry farms with full dignity.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/60 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Zap className="h-3.5 w-3.5 text-[#15803d]" />
                    Electricity ({bijliShare}% split)
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#15803d]">
                    <AnimatedNumber
                      value={previewBijli}
                      decimals={2}
                      suffix=" kWh"
                    />
                  </p>
                </div>
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50/70 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-yellow-800">
                    <Flame className="h-3.5 w-3.5 text-yellow-600" />
                    Cooking Gas ({100 - bijliShare}% split)
                  </p>
                  <p className="mt-1 text-2xl font-bold text-yellow-600">
                    <AnimatedNumber
                      value={previewGas}
                      decimals={2}
                      suffix=" m³"
                    />
                  </p>
                </div>
                <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/60 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Leaf className="h-3.5 w-3.5 text-[#15803d]" />
                    Organic Fertilizer (18% dry)
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#15803d]">
                    <AnimatedNumber
                      value={previewFertilizer}
                      decimals={1}
                      suffix=" kg"
                    />
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Recent Entries Preview */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Recent Waste Entries
              </h2>
              <p className="text-xs text-slate-500">
                Latest 5 contributions logged in the system
              </p>
            </div>
            <Link
              href="/sources"
              className="text-xs font-semibold text-[#15803d] hover:underline"
            >
              View All Sources →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-emerald-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-4">Source</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Area</th>
                  <th className="py-2.5 pr-4">Weight</th>
                  <th className="py-2.5">Stream</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entries.slice(0, 5).map((entry) => (
                  <tr key={entry.id} className="hover:bg-emerald-50/40">
                    <td className="py-2.5 pr-4 font-semibold text-slate-900">
                      {entry.sourceName}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">
                      {SOURCE_TYPE_LABELS[entry.sourceType]}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">{entry.area}</td>
                    <td className="py-2.5 pr-4 font-bold text-[#15803d]">
                      {entry.kg} kg
                    </td>
                    <td className="py-2.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
