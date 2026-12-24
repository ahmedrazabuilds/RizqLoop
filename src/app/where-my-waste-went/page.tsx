"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Flame,
  GitBranch,
  Leaf,
  MapPin,
  Sparkles,
  Wheat,
  Zap,
} from "lucide-react";
import { AnimatedNumber, PageTransition } from "@/components/MotionPrimitives";
import { SOURCE_TYPE_LABELS } from "@/lib/demoData";
import { useBijliShare, useWasteEntries } from "@/lib/storage";

function AnimatedFlowArrow() {
  return (
    <div className="flex items-center justify-center py-2 lg:px-1 lg:py-0">
      <motion.div
        animate={{ x: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="hidden h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-[#15803d] shadow-xs lg:flex"
      >
        <ArrowRight className="h-5 w-5" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 5, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-[#15803d] shadow-xs lg:hidden"
      >
        <ArrowDown className="h-4.5 w-4.5" />
      </motion.div>
    </div>
  );
}

export default function WhereMyWasteWentPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const [selectedId, setSelectedId] = useState<string>("");

  const activeEntry =
    entries.find((e) => e.id === selectedId) ?? entries[0] ?? null;

  if (!activeEntry) {
    return (
      <PageTransition routeKey="trace">
        <div className="rounded-3xl border border-[#bbf7d0] bg-white p-8 text-center text-sm text-slate-600">
          No waste entries found yet. Add an entry on the Give Waste page to
          trace its journey.
        </div>
      </PageTransition>
    );
  }

  const isFeed = activeEntry.category === "category1";
  const biogasM3 = isFeed ? 0 : (activeEntry.kg / 1000) * 100;
  const electricityKwh = biogasM3 * (bijliShare / 100) * 1.8;
  const cookingGasM3 = biogasM3 * ((100 - bijliShare) / 100);
  const fertilizerKg = isFeed ? 0 : activeEntry.kg * 0.18;

  return (
    <PageTransition routeKey="trace">
      <div className="space-y-6">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
            <GitBranch className="h-6 w-6 text-[#15803d]" />
            Where My Waste Went
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Select any contributor below to trace their food waste step-by-step
            from collection to final community impact.
          </p>
        </div>

        {/* Source Selector */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <label
            htmlFor="sourceSelect"
            className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Select a Source Entry to Trace
          </label>
          <select
            id="sourceSelect"
            value={activeEntry.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
          >
            {entries.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.sourceName} ({SOURCE_TYPE_LABELS[entry.sourceType]} •{" "}
                {entry.area}) — {entry.kg} kg [
                {entry.category === "category1"
                  ? "Animal Feed"
                  : "Biogas & Fertilizer"}
                ]
              </option>
            ))}
          </select>
        </section>

        {/* Step-by-Step Animated Flow */}
        <section className="flex flex-col items-stretch lg:flex-row lg:items-center">
          {/* Step 1: Collected */}
          <motion.div
            key={`step1-${activeEntry.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#14532d]">
              <Building2 className="h-3.5 w-3.5" />
              Step 1: Collected
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              {activeEntry.sourceName}
            </h2>
            <p className="text-xs text-slate-500">
              {SOURCE_TYPE_LABELS[activeEntry.sourceType]} • {activeEntry.area}
            </p>
            <p className="mt-3 text-3xl font-extrabold text-[#15803d]">
              <AnimatedNumber value={activeEntry.kg} suffix=" kg" />
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Food age: {activeEntry.ageHours} hrs •{" "}
              {activeEntry.weightConfirmed
                ? "Volunteer confirmed"
                : "Pending confirmation"}
            </p>
          </motion.div>

          <AnimatedFlowArrow />

          {/* Step 2: Processing Stream */}
          <motion.div
            key={`step2-${activeEntry.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className={`flex-1 rounded-3xl border bg-white p-5 shadow-sm ${
              isFeed ? "border-[#bbf7d0]" : "border-yellow-300"
            }`}
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                isFeed
                  ? "bg-emerald-100 text-[#14532d]"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Step 2: Processing
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              {isFeed ? "Animal Feed" : "Biogas & Fertilizer"}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {isFeed
                ? "Edible surplus is sanitized and converted into nutritious livestock & poultry feed — never served on human plates."
                : "Non-edible waste enters sealed anaerobic digesters where bacteria convert it into methane biogas and organic compost."}
            </p>
          </motion.div>

          <AnimatedFlowArrow />

          {/* Step 3: Energy & Resource Output */}
          <motion.div
            key={`step3-${activeEntry.id}-${bijliShare}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex-1 rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#14532d]">
              {isFeed ? (
                <Wheat className="h-3.5 w-3.5" />
              ) : (
                <Zap className="h-3.5 w-3.5" />
              )}
              Step 3: Output Created
            </span>

            {isFeed ? (
              <div className="mt-3">
                <p className="text-3xl font-extrabold text-[#15803d]">
                  <AnimatedNumber value={activeEntry.kg} suffix=" kg" />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  100% High-Protein Animal Feed
                </p>
              </div>
            ) : (
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <Zap className="h-4 w-4 text-[#15803d]" /> Electricity (
                    {bijliShare}%)
                  </span>
                  <strong className="text-[#15803d]">
                    {electricityKwh.toFixed(1)} kWh
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-yellow-800">
                    <Flame className="h-4 w-4 text-yellow-600" /> Cooking Gas (
                    {100 - bijliShare}%)
                  </span>
                  <strong className="text-yellow-600">
                    {cookingGasM3.toFixed(1)} m³
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <Leaf className="h-4 w-4 text-[#15803d]" /> Fertilizer
                  </span>
                  <strong className="text-[#15803d]">
                    {fertilizerKg.toFixed(1)} kg
                  </strong>
                </div>
              </div>
            )}
          </motion.div>

          <AnimatedFlowArrow />

          {/* Step 4: Final Community Destination */}
          <motion.div
            key={`step4-${activeEntry.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex-1 rounded-3xl border border-[#86efac] bg-gradient-to-br from-[#14532d] to-[#16a34a] p-5 text-white shadow-md"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-50">
              <MapPin className="h-3.5 w-3.5" />
              Step 4: Delivered
            </span>

            {isFeed ? (
              <div className="mt-3 space-y-1.5 text-xs text-emerald-50">
                <p className="text-sm font-bold text-white">
                  Karachi Livestock &amp; Poultry Farms
                </p>
                <p>• Landhi Cattle Colony (55%)</p>
                <p>• Gadap Town Poultry &amp; Dairy (30%)</p>
                <p>• Bin Qasim Livestock Farm (15%)</p>
              </div>
            ) : (
              <div className="mt-3 space-y-1.5 text-xs text-emerald-50">
                <p className="text-sm font-bold text-white">
                  Karachi Homes, Clinics &amp; Farms
                </p>
                <p>
                  • Electricity: Korangi &amp; Lyari microgrids (
                  {electricityKwh.toFixed(1)} kWh)
                </p>
                <p>
                  • Cooking Gas: Lyari &amp; Korangi kitchens (
                  {cookingGasM3.toFixed(1)} m³)
                </p>
                <p>
                  • Fertilizer: Malir &amp; Clifton nurseries (
                  {fertilizerKg.toFixed(1)} kg)
                </p>
              </div>
            )}
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
}
