"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateDashboardMetrics } from "@/lib/calculations";
import { SOURCE_TYPE_LABELS } from "@/lib/demoData";
import {
  resetDemoData,
  useBijliShare,
  useWasteEntries,
} from "@/lib/storage";

export default function DashboardPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const [resetNotice, setResetNotice] = useState<string>("");

  const metrics = calculateDashboardMetrics(entries, bijliShare);

  const handleResetDemo = () => {
    resetDemoData();
    setResetNotice("Demo data wapas reset ho gaya hai.");
    setTimeout(() => setResetNotice(""), 3000);
  };

  const recentEntries = entries.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Dignity Banner on Home Screen */}
      <section className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-900 to-emerald-800 p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-emerald-700/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-100">
              RizqLoop Karachi • Izzat aur Tawanai
            </span>
            <h1 className="text-xl font-bold leading-snug sm:text-2xl">
              Bacha hua khana ghareeb ki plate mein nahi jayega — woh system
              mein ja kar bijli, gas aur khaad ban kar izzat ke sath wapas
              ayega.
            </h1>
            <p className="text-sm text-emerald-100/90">
              Category 1 (khanay ke qabil) sirf animal feed banta hai. Category 2
              (khanay ke qabil nahi) band tank mein anaerobic digestion se
              biogas, bijli, chulhay ki gas aur organic fertilizer banta hai.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
            <Link
              href="/add"
              className="rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-emerald-900 shadow-sm transition hover:bg-emerald-50"
            >
              + Waste Add Karo
            </Link>
            <button
              type="button"
              onClick={handleResetDemo}
              className="rounded-xl border border-emerald-400/50 bg-emerald-800/60 px-4 py-2 text-center text-xs font-medium text-emerald-100 transition hover:bg-emerald-700"
            >
              Demo Data Reset Karo
            </button>
          </div>
        </div>
        {resetNotice && (
          <p className="mt-3 rounded-lg bg-emerald-700/70 px-3 py-1.5 text-xs font-medium text-white">
            {resetNotice}
          </p>
        )}
      </section>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Waste Collect
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {metrics.totalWasteKg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {metrics.totalEntries} entries • {metrics.confirmedCount} weight
            confirmed
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            Category 1 (Khanay ke Qabil)
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-950">
            {metrics.cat1Kg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-amber-800">
            Sirf Animal Feed: {metrics.animalFeedKg.toLocaleString()} kg (Insano
            ko nahi)
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Category 2 (Digestion)
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-950">
            {metrics.cat2Kg.toLocaleString()} kg
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Biogas tayyar: {metrics.biogasM3.toFixed(1)} m³ (Estimate)
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
            Pilot Area Waste Overcome
          </p>
          <p className="mt-2 text-3xl font-bold text-sky-950">
            {metrics.pilotOvercomePercent}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-200">
            <div
              className="h-full rounded-full bg-sky-600 transition-all"
              style={{ width: `${metrics.pilotOvercomePercent}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-sky-800">
            {metrics.totalWasteKg.toLocaleString()} /{" "}
            {metrics.pilotTargetKg.toLocaleString()} kg pilot target
          </p>
        </div>
      </section>

      {/* Energy & Resource Outputs */}
      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            System Outputs (Estimates)
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Biogas Split: {metrics.bijliSharePercent}% Bijli /{" "}
            {metrics.gasSharePercent}% Chulhay ki Gas
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Animal Feed (Cat 1)
            </p>
            <p className="mt-1 text-2xl font-bold text-amber-700">
              {metrics.animalFeedKg.toLocaleString()} kg
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Poultry aur cattle farms ke liye
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Biogas Output (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">
              {metrics.biogasM3.toFixed(1)} m³
            </p>
            <p className="mt-1 text-xs text-slate-500">
              1,000 kg Cat 2 = 100 m³ biogas
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Bijli / Generator (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-700">
              {metrics.bijliKwh.toFixed(1)} kWh
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {metrics.bijliSharePercent}% biogas × 1.8 kWh/m³
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">
              Chulhay ki Gas &amp; Khaad (Estimate)
            </p>
            <p className="mt-1 text-2xl font-bold text-teal-700">
              {metrics.gasM3.toFixed(1)} m³{" "}
              <span className="text-sm font-semibold text-slate-500">
                + {metrics.fertilizerKg.toFixed(0)} kg khaad
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {metrics.gasSharePercent}% gas + 18% dry organic fertilizer
            </p>
          </div>
        </div>
      </section>

      {/* Estimate Disclaimer */}
      <section className="rounded-xl border border-slate-200 bg-slate-100/80 px-4 py-3 text-xs text-slate-700">
        <strong className="font-semibold text-slate-900">
          Andaza (Estimate) Note:
        </strong>{" "}
        Dashboard par dikhaye gaye bijli, gas, biogas aur fertilizer ke numbers
        standard scientific estimates par mabni hain (1 tonne Category 2 waste =
        100 m³ biogas; 1 m³ biogas = 1.8 kWh bijli; dry organic fertilizer =
        Category 2 kg ka 18%).
      </section>

      {/* Recent Karachi Waste Entries */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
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
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Sab Sources Dekhein →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2.5 pr-4">Source</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Weight</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5">Volunteer Confirm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-medium text-slate-900">
                    {entry.sourceName}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {SOURCE_TYPE_LABELS[entry.sourceType]}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{entry.area}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-900">
                    {entry.kg} kg
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        entry.category === "category1"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {entry.category === "category1"
                        ? "Cat 1 (Feed)"
                        : "Cat 2 (Biogas)"}
                    </span>
                  </td>
                  <td className="py-3">
                    {entry.weightConfirmed ? (
                      <span className="text-xs font-semibold text-emerald-700">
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
