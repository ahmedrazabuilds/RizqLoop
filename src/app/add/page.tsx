"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Flame,
  GitBranch,
  HeartHandshake,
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

  // System auto-decision based on food age
  const autoCategory: WasteCategory =
    numericAge <= 6 ? "category1" : "category2";
  const isAnimalFeed = autoCategory === "category1";

  const previewBiogas = !isAnimalFeed ? (numericKg / 1000) * 100 : 0;
  const previewBijli = previewBiogas * (bijliShare / 100) * 1.8;
  const previewGas = previewBiogas * ((100 - bijliShare) / 100);
  const previewFertilizer = !isAnimalFeed ? numericKg * 0.18 : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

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
      category: autoCategory,
      weightConfirmed,
    };

    saveWasteEntries([newEntry, ...entries]);
    setSavedEntry(newEntry);
    setSourceName("");
    setKg("");
    setCustomArea("");
    setAgeHours("4");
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

        <AnimatePresence mode="wait">
          {savedEntry ? (
            <motion.section
              key="thank-you-screen"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-3xl border border-[#86efac] bg-gradient-to-br from-[#14532d] via-[#15803d] to-[#15a249] p-8 text-center text-white shadow-xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                  delay: 0.1,
                }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-2 ring-white/30"
              >
                <HeartHandshake className="h-8 w-8 text-white" />
              </motion.div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight">
                Thank You for Saving Life!
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-emerald-50/90">
                Your contribution has been logged into the RizqLoop circular
                system and dashboard metrics have been updated.
              </p>

              <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/15 p-4 ring-1 ring-white/20">
                  <p className="text-[11px] font-semibold uppercase text-emerald-100">
                    Source
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {savedEntry.sourceName}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 ring-1 ring-white/20">
                  <p className="text-[11px] font-semibold uppercase text-emerald-100">
                    Quantity Donated
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {savedEntry.kg} kg
                  </p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 ring-1 ring-white/20">
                  <p className="text-[11px] font-semibold uppercase text-emerald-100">
                    Routed To
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {savedEntry.category === "category1"
                      ? "Animal Feed"
                      : "Biogas & Fertilizer"}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/where-my-waste-went"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#14532d] shadow-md transition hover:scale-[1.02] hover:bg-emerald-50"
                >
                  <GitBranch className="h-4 w-4" />
                  View Where My Waste Went
                </Link>
                <button
                  type="button"
                  onClick={() => setSavedEntry(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Another
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.div
              key="give-waste-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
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
                        onChange={(e) =>
                          setSourceType(e.target.value as SourceType)
                        }
                        className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
                      >
                        {Object.entries(SOURCE_TYPE_LABELS).map(
                          ([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          )
                        )}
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
                    </div>
                  </div>

                  {/* Automatic System Decision Banner */}
                  <div
                    className={`rounded-2xl border p-4 transition-colors ${
                      isAnimalFeed
                        ? "border-[#86efac] bg-emerald-50/80 text-[#14532d]"
                        : "border-yellow-300 bg-yellow-50/80 text-yellow-900"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Cpu
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          isAnimalFeed ? "text-[#15803d]" : "text-yellow-600"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-bold">
                          {isAnimalFeed
                            ? "System Decision: Animal Feed — food is within 6 hours"
                            : "System Decision: Biogas & Fertilizer — food is older than 6 hours"}
                        </p>
                        <p className="mt-1 text-xs opacity-90">
                          {isAnimalFeed
                            ? "Automatically routed to hygienic livestock & poultry feed processing (never served on human plates)."
                            : "Automatically routed to sealed anaerobic digestion to produce electricity, cooking gas, and organic fertilizer."}
                        </p>
                      </div>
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
                    Donate &amp; Save Waste Entry
                  </button>
                </form>

                {/* Live Estimate Preview Card */}
                <aside className="h-fit space-y-4 rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">
                      Live Impact Preview
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isAnimalFeed
                          ? "bg-emerald-100 text-[#14532d]"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {isAnimalFeed ? "Animal Feed" : "Biogas & Fertilizer"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Updates live as you change weight or food age:
                  </p>

                  {isAnimalFeed ? (
                    <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/70 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <Wheat className="h-4 w-4 text-[#15803d]" />
                        Animal Feed Output (100%)
                      </div>
                      <p className="mt-2 text-3xl font-extrabold text-[#15803d]">
                        <AnimatedNumber
                          value={numericKg}
                          decimals={1}
                          suffix=" kg"
                        />
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600">
                        Sent directly to cattle and poultry farms with full
                        dignity.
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

                  <div className="flex items-center gap-2 rounded-xl bg-emerald-50/60 px-3 py-2 text-[11px] text-slate-600">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                    Auto-switched at 6 hours safety threshold.
                  </div>
                </aside>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
