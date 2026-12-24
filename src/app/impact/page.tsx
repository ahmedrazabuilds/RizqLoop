"use client";

import { CloudOff, Flame, Leaf, Recycle, TrendingUp, Zap } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AnimatedNumber,
  MotionCard,
  PageTransition,
  StaggerContainer,
} from "@/components/MotionPrimitives";
import {
  CO2_SAVED_PER_KG,
  calculateDashboardMetrics,
  calculateOutputTracking,
  getMonthlyImpactBreakdown,
} from "@/lib/calculations";
import { useBijliShare, useWasteEntries } from "@/lib/storage";

export default function ImpactPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();

  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const monthlyRows = getMonthlyImpactBreakdown(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  const totalCo2SavedKg = Math.round(metrics.totalWasteKg * CO2_SAVED_PER_KG);

  const areaEnergyData = [
    {
      area: "Korangi",
      electricityKwh: Number((tracking.bijliRows[0]?.amount ?? 0).toFixed(1)),
      gasM3: Number((tracking.gasRows[1]?.amount ?? 0).toFixed(1)),
    },
    {
      area: "Lyari",
      electricityKwh: Number((tracking.bijliRows[1]?.amount ?? 0).toFixed(1)),
      gasM3: Number((tracking.gasRows[0]?.amount ?? 0).toFixed(1)),
    },
    {
      area: "Saddar / F.B. Area",
      electricityKwh: Number((tracking.bijliRows[2]?.amount ?? 0).toFixed(1)),
      gasM3: Number((tracking.gasRows[2]?.amount ?? 0).toFixed(1)),
    },
    {
      area: "Gulshan-e-Iqbal",
      electricityKwh: Number((tracking.bijliRows[3]?.amount ?? 0).toFixed(1)),
      gasM3: 0,
    },
  ];

  return (
    <PageTransition routeKey="impact">
      <div className="space-y-8">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
            <TrendingUp className="h-6 w-6 text-[#15803d]" />
            Karachi Environmental &amp; Energy Impact
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monthly waste diversion progress, CO₂ emissions prevented, and
            area-wise clean energy impact across Karachi.
          </p>
        </div>

        {/* Karachi Impact KPI Cards */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Saved from Landfills
              </span>
              <Recycle className="h-5 w-5 text-[#15803d]" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-[#15803d]">
              <AnimatedNumber value={metrics.totalWasteKg} suffix=" kg" />
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {metrics.pilotOvercomePercent}% of 10,000 kg pilot target
            </p>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                CO₂ Prevented (Est.)
              </span>
              <CloudOff className="h-5 w-5 text-[#15803d]" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-[#15803d]">
              <AnimatedNumber value={totalCo2SavedKg} suffix=" kg" />
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Avoided landfill methane (~1.9 kg CO₂e/kg)
            </p>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Clean Energy Generated
              </span>
              <Zap className="h-5 w-5 text-[#15803d]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#15803d]">
              <AnimatedNumber
                value={metrics.bijliKwh}
                decimals={1}
                suffix=" kWh"
              />
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-yellow-600">
              <Flame className="h-3.5 w-3.5" />
              + {metrics.gasM3.toFixed(1)} m³ Cooking Gas
            </p>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Fertilizer &amp; Feed
              </span>
              <Leaf className="h-5 w-5 text-[#15803d]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#15803d]">
              <AnimatedNumber
                value={metrics.fertilizerKg}
                decimals={1}
                suffix=" kg"
              />
            </p>
            <p className="mt-1 text-xs text-slate-500">
              + {metrics.animalFeedKg.toLocaleString()} kg Animal Feed
            </p>
          </MotionCard>
        </StaggerContainer>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Monthly Overcome & Energy Chart */}
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">
              Monthly Output Growth (Jan – Jun)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Electricity (kWh), Cooking Gas (m³), and Fertilizer (kg) produced
              each month
            </p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyRows}
                  margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      borderColor: "#bbf7d0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="electricityKwh"
                    name="Electricity (kWh)"
                    fill="#15803d"
                    radius={[6, 6, 0, 0]}
                    animationDuration={800}
                  />
                  <Bar
                    dataKey="cookingGasM3"
                    name="Cooking Gas (m³)"
                    fill="#eab308"
                    radius={[6, 6, 0, 0]}
                    animationDuration={800}
                  />
                  <Bar
                    dataKey="fertilizerKg"
                    name="Fertilizer (kg)"
                    fill="#86efac"
                    radius={[6, 6, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Area-Wise Electricity & Gas Usage */}
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">
              Area-Wise Electricity &amp; Cooking Gas Use
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              How generated electricity (kWh) and cooking gas (m³) serve
              Karachi neighborhoods
            </p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={areaEnergyData}
                  margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="area"
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      borderColor: "#bbf7d0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="electricityKwh"
                    name="Electricity (kWh)"
                    fill="#16a34a"
                    radius={[6, 6, 0, 0]}
                    animationDuration={850}
                  />
                  <Bar
                    dataKey="gasM3"
                    name="Cooking Gas (m³)"
                    fill="#ca8a04"
                    radius={[6, 6, 0, 0]}
                    animationDuration={850}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Monthly Percentage & Output Table */}
        <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Monthly Impact Breakdown (Jan – Jun)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Month-by-month waste diverted, overcome percentage, energy outputs,
            and CO₂ savings
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-emerald-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Month</th>
                  <th className="py-3 pr-4 text-right">Waste (kg)</th>
                  <th className="py-3 pr-4 text-right">Overcome %</th>
                  <th className="py-3 pr-4 text-right">Electricity</th>
                  <th className="py-3 pr-4 text-right">Cooking Gas</th>
                  <th className="py-3 pr-4 text-right">Fertilizer</th>
                  <th className="py-3 pr-4 text-right">Animal Feed</th>
                  <th className="py-3 text-right">CO₂ Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthlyRows.map((row) => (
                  <tr
                    key={row.month}
                    className="transition-colors hover:bg-emerald-50/40"
                  >
                    <td className="py-3 pr-4 font-semibold text-slate-900">
                      {row.month} 2026
                    </td>
                    <td className="py-3 pr-4 text-right font-bold text-[#15803d]">
                      {row.collectedKg.toLocaleString()} kg
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-[#14532d]">
                        {row.overcomePercent}%
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-medium text-[#15803d]">
                      {row.electricityKwh.toFixed(1)} kWh
                    </td>
                    <td className="py-3 pr-4 text-right font-medium text-yellow-600">
                      {row.cookingGasM3.toFixed(1)} m³
                    </td>
                    <td className="py-3 pr-4 text-right text-slate-700">
                      {row.fertilizerKg.toFixed(1)} kg
                    </td>
                    <td className="py-3 pr-4 text-right text-slate-700">
                      {row.animalFeedKg.toLocaleString()} kg
                    </td>
                    <td className="py-3 text-right font-semibold text-[#15803d]">
                      {row.co2SavedKg.toLocaleString()} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Estimate Note */}
        <section className="rounded-2xl border border-[#bbf7d0] bg-white px-5 py-3.5 text-xs text-slate-600 shadow-xs">
          <strong className="font-semibold text-[#14532d]">
            Impact Estimate Note:
          </strong>{" "}
          All monthly percentages, energy yields, and CO₂ savings are calculated
          dynamically from your logged entries using standard conversion
          estimates (1 tonne Biogas &amp; Fertilizer waste = 100 m³ biogas; 1 m³
          biogas = 1.8 kWh electricity; dry fertilizer = 18%; CO₂ prevented =
          ~1.9 kg CO₂e per kg diverted).
        </section>
      </div>
    </PageTransition>
  );
}
