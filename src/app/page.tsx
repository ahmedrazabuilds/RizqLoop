"use client";

import { useState } from "react";
import Link from "next/link";
import OutputTrackingSection from "@/components/OutputTrackingSection";
import {
  calculateDashboardMetrics,
  calculateOutputTracking,
} from "@/lib/calculations";
import { SOURCE_TYPE_LABELS } from "@/lib/demoData";
import {
  resetDemoData,
  saveBijliShare,
  useBijliShare,
  useWasteEntries,
} from "@/lib/storage";

export default function DashboardPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const [resetNotice, setResetNotice] = useState<string>("");
  const [splitReason, setSplitReason] = useState<string>("");

  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  const handleResetDemo = () => {
    resetDemoData();
    setSplitReason("");
    setResetNotice("Demo data wapas reset ho gaya hai.");
    setTimeout(() => setResetNotice(""), 3000);
  };

  const handleSliderChange = (value: number) => {
    saveBijliShare(value);
    setSplitReason(
      `Manual Control: Aap ne khud ${value}% Bijli aur ${100 - value}% Chulhay ki Gas set kiya hai.`
    );
  };

  const handleAutoPriority = () => {
    saveBijliShare(75);
    setSplitReason(
      "Kami ke hisaab se Auto: Korangi aur Lyari mein rozana 10–12 ghante load-shedding (bijli ki kami) zyada honay ki wajah se Bijli ka hissa 50% se barha kar 75% kar diya gaya hai (Gas 25%)."
    );
  };

  const handleDefaultSplit = () => {
    saveBijliShare(50);
    setSplitReason(
      "Default 50/50 taqseem wapas set kar di gayi hai (50% Bijli, 50% Chulhay ki Gas)."
    );
  };

  const recentEntries = entries.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Dignity Banner on Home Screen */}
      <section className="rounded-2xl border border-[#86efac] bg-gradient-to-r from-[#14532d] to-[#16a34a] p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-50">
              RizqLoop Karachi • Izzat aur Tawanai
            </span>
            <h1 className="text-xl font-bold leading-snug sm:text-2xl">
              Bacha hua khana ghareeb ki plate mein nahi jayega — woh system
              mein ja kar bijli, gas aur khaad ban kar izzat ke sath wapas
              ayega.
            </h1>
            <p className="text-sm text-emerald-50/90">
              Category 1 (khanay ke qabil) sirf animal feed banta hai. Category 2
              (khanay ke qabil nahi) band tank mein anaerobic digestion se
              biogas, bijli, chulhay ki gas aur organic fertilizer banta hai.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
            <Link
              href="/add"
              className="rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#14532d] shadow-sm transition hover:bg-emerald-50"
            >
              + Waste Add Karo
            </Link>
            <button
              type="button"
              onClick={handleResetDemo}
              className="rounded-xl border border-white/35 bg-white/10 px-4 py-2 text-center text-xs font-medium text-white transition hover:bg-white/20"
            >
              Demo Data Reset Karo
            </button>
          </div>
        </div>
        {resetNotice && (
          <p className="mt-3 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-medium text-white">
            {resetNotice}
          </p>
        )}
      </section>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Waste Collect
          </p>
          <p className="mt-2 text-3xl font-bold text-[#15803d]">
            {metrics.totalWasteKg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {metrics.totalEntries} entries • {metrics.confirmedCount} weight
            confirmed
          </p>
        </div>

        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Category 1 (Khanay ke Qabil)
          </p>
          <p className="mt-2 text-3xl font-bold text-[#15803d]">
            {metrics.cat1Kg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Sirf Animal Feed: {metrics.animalFeedKg.toLocaleString()} kg (Insano
            ko nahi)
          </p>
        </div>

        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Category 2 (Digestion)
          </p>
          <p className="mt-2 text-3xl font-bold text-[#15803d]">
            {metrics.cat2Kg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Biogas tayyar: {metrics.biogasM3.toFixed(1)} m³ (Estimate)
          </p>
        </div>

        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Pilot Area Waste Overcome
          </p>
          <p className="mt-2 text-3xl font-bold text-[#15803d]">
            {metrics.pilotOvercomePercent}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-[#16a34a] transition-all"
              style={{ width: `${metrics.pilotOvercomePercent}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-slate-600">
            {metrics.totalWasteKg.toLocaleString()} /{" "}
            {metrics.pilotTargetKg.toLocaleString()} kg pilot target
          </p>
        </div>
      </section>

      {/* Step 5: Biogas Taqseem Control */}
      <section className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Biogas Taqseem Control (Bijli vs Chulhay ki Gas)
            </h2>
            <p className="text-xs text-slate-600">
              Slider se bijli aur gas ka percentage badlein — ya load-shedding
              walay areas ke liye auto mode chalayein.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAutoPriority}
              className="rounded-xl bg-[#15803d] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#14532d]"
            >
              Kami ke hisaab se auto
            </button>
            <button
              type="button"
              onClick={handleDefaultSplit}
              className="rounded-xl border border-[#bbf7d0] bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
            >
              50/50 Default
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-[#15803d]">
              Bijli (Generator): {metrics.bijliSharePercent}% →{" "}
              {metrics.bijliKwh.toFixed(1)} kWh
            </span>
            <span className="text-yellow-600">
              Chulhay ki Gas: {metrics.gasSharePercent}% →{" "}
              {metrics.gasM3.toFixed(1)} m³
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            step={5}
            aria-label="Bijli aur Gas taqseem slider"
            value={metrics.bijliSharePercent}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-yellow-200 accent-[#16a34a]"
          />

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-yellow-300">
            <div
              className="h-full bg-[#16a34a] transition-all"
              style={{ width: `${metrics.bijliSharePercent}%` }}
            />
          </div>

          {splitReason && (
            <div className="rounded-xl border border-[#bbf7d0] bg-emerald-50/80 px-3.5 py-2.5 text-xs font-medium text-[#14532d]">
              {splitReason}
            </div>
          )}
        </div>
      </section>

      {/* Energy & Resource Outputs */}
      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            System Outputs (Estimates)
          </h2>
          <span className="text-xs font-medium text-slate-600">
            Biogas Split: {metrics.bijliSharePercent}% Bijli /{" "}
            {metrics.gasSharePercent}% Chulhay ki Gas
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Animal Feed (Cat 1)
            </p>
            <p className="mt-1 text-2xl font-bold text-[#15803d]">
              {metrics.animalFeedKg.toLocaleString()} kg
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Poultry aur cattle farms ke liye
            </p>
          </div>

          <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Biogas Output (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-[#15803d]">
              {metrics.biogasM3.toFixed(1)} m³
            </p>
            <p className="mt-1 text-xs text-slate-500">
              1,000 kg Cat 2 = 100 m³ biogas
            </p>
          </div>

          <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Bijli / Generator (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-[#15803d]">
              {metrics.bijliKwh.toFixed(1)} kWh
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {metrics.bijliSharePercent}% biogas × 1.8 kWh/m³
            </p>
          </div>

          <div className="rounded-2xl border border-yellow-300 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-yellow-700">
              Chulhay ki Gas &amp; Khaad (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-yellow-600">
              {metrics.gasM3.toFixed(1)} m³{" "}
              <span className="text-sm font-semibold text-[#15803d]">
                + {metrics.fertilizerKg.toFixed(1)} kg khaad
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {metrics.gasSharePercent}% gas (peela) + 18% dry organic fertilizer
            </p>
          </div>
        </div>
      </section>

      {/* Step 6: Output Tracking Tables */}
      <OutputTrackingSection tracking={tracking} metrics={metrics} />

      {/* Estimate Disclaimer */}
      <section className="rounded-xl border border-[#bbf7d0] bg-white px-4 py-3 text-xs text-slate-700">
        <strong className="font-semibold text-[#14532d]">
          Andaza (Estimate) Note:
        </strong>{" "}
        Dashboard par dikhaye gaye bijli, gas, biogas aur fertilizer ke numbers
        standard scientific estimates par mabni hain (1 tonne Category 2 waste =
        100 m³ biogas; 1 m³ biogas = 1.8 kWh bijli; dry organic fertilizer =
        Category 2 kg ka 18%).
      </section>

      {/* Recent Karachi Waste Entries */}
      <section className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Haal hi ki Waste Entries (Karachi)
            </h2>
            <p className="text-xs text-slate-500">
              Hotels, restaurants, shadi halls aur markets se collect kiya gaya
              record
            </p>
          </div>
          <Link
            href="/sources"
            className="text-xs font-semibold text-[#15803d] hover:underline"
          >
            Sab Sources Dekhein →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-emerald-100 text-xs uppercase text-slate-500">
                <th className="py-2.5 pr-4">Source</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Weight</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5">Volunteer Confirm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-50">
              {recentEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-emerald-50/40">
                  <td className="py-3 pr-4 font-medium text-slate-900">
                    {entry.sourceName}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {SOURCE_TYPE_LABELS[entry.sourceType]}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{entry.area}</td>
                  <td className="py-3 pr-4 font-semibold text-[#15803d]">
                    {entry.kg} kg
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
                        ? "Cat 1 (Feed)"
                        : "Cat 2 (Biogas)"}
                    </span>
                  </td>
                  <td className="py-3">
                    {entry.weightConfirmed ? (
                      <span className="text-xs font-semibold text-[#15803d]">
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-rose-600">
                        Pending (No)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
