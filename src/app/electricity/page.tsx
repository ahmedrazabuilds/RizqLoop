"use client";

import { Zap } from "lucide-react";
import OutputDetailPage from "@/components/OutputDetailPage";
import {
  calculateDashboardMetrics,
  calculateOutputTracking,
} from "@/lib/calculations";
import { saveBijliShare, useBijliShare, useWasteEntries } from "@/lib/storage";

export default function ElectricityPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  return (
    <OutputDetailPage
      routeKey="electricity"
      title="Electricity"
      subtitle="Biogas-powered generator output prioritized for Karachi areas facing heavy load-shedding."
      icon={<Zap className="h-5 w-5" />}
      totalValue={metrics.bijliKwh}
      unit="kWh"
      decimals={1}
      accent="green"
      sourceNote={`Currently allocating ${metrics.bijliSharePercent}% of ${metrics.biogasM3.toFixed(1)} m³ biogas to Electricity (1 m³ = 1.8 kWh).`}
      rows={tracking.bijliRows}
      extraSection={
        <section className="flex flex-col gap-3 rounded-3xl border border-[#bbf7d0] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Load-Shedding Priority Mode ({metrics.bijliSharePercent}%
              Electricity)
            </h2>
            <p className="text-xs text-slate-600">
              Korangi and Lyari face 10–12 hours of daily outages. Increase
              electricity share to support clinics and community microgrids.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => saveBijliShare(75)}
              className="rounded-full bg-[#15803d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#14532d]"
            >
              Prioritize Electricity (75%)
            </button>
            <button
              type="button"
              onClick={() => saveBijliShare(50)}
              className="rounded-full border border-[#bbf7d0] bg-emerald-50 px-4 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
            >
              Reset 50%
            </button>
          </div>
        </section>
      }
    />
  );
}
