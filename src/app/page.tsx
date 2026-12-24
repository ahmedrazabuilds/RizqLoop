"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Flame,
  Leaf,
  PlusCircle,
  Recycle,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wheat,
  Zap,
} from "lucide-react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AnimatedNumber,
  CircularProgressRing,
  MotionCard,
  PageTransition,
  StaggerContainer,
} from "@/components/MotionPrimitives";
import {
  calculateDashboardMetrics,
  getMonthlyOvercomeData,
} from "@/lib/calculations";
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
  const monthlyData = getMonthlyOvercomeData(entries);

  const handleResetDemo = () => {
    resetDemoData();
    setSplitReason("");
    setResetNotice("Demo data has been reset to defaults.");
    setTimeout(() => setResetNotice(""), 3000);
  };

  const handleSliderChange = (value: number) => {
    saveBijliShare(value);
    setSplitReason(
      `Manual Mode: You allocated ${value}% to Electricity and ${100 - value}% to Cooking Gas.`
    );
  };

  const handleAutoPriority = () => {
    saveBijliShare(75);
    setSplitReason(
      "Auto-Adjusted by Shortage: High load-shedding areas (Korangi & Lyari, 10–12 hrs/day outage) require extra power, so Electricity share was raised from 50% to 75% (Cooking Gas 25%)."
    );
  };

  const handleDefaultSplit = () => {
    saveBijliShare(50);
    setSplitReason(
      "Balanced 50/50 split restored (50% Electricity, 50% Cooking Gas)."
    );
  };

  return (
    <PageTransition routeKey="dashboard">
      <div className="space-y-8">
        {/* Hero Section with Seamless Green Logo & Animated Circular Progress Ring */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14532d] via-[#15803d] to-[#15a249] p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                <Image
                  src="/logo-green.png"
                  alt="RizqLoop — Turn Waste into Wealth"
                  width={1536}
                  height={1024}
                  priority
                  className="h-20 w-auto rounded-2xl object-contain sm:h-24"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-50 ring-1 ring-white/20">
                  <Sparkles className="h-3.5 w-3.5" />
                  RizqLoop Karachi • Dignity &amp; Clean Energy
                </span>
              </div>
              <h1 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                Leftover food will never go onto a poor person&apos;s plate — it
                enters our system and returns with dignity as electricity,
                cooking gas, and organic fertilizer.
              </h1>
              <p className="text-sm leading-relaxed text-emerald-50/90">
                Edible surplus becomes <strong>Animal Feed</strong> for farms.
                Non-edible food goes into sealed anaerobic digesters to produce{" "}
                <strong>Biogas &amp; Fertilizer</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/add"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#14532d] shadow-md transition hover:scale-[1.02] hover:bg-emerald-50 active:scale-95"
                >
                  <PlusCircle className="h-4 w-4" />
                  Give Waste
                </Link>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 active:scale-95"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Data
                </button>
              </div>

              {resetNotice && (
                <p className="inline-block rounded-xl bg-white/20 px-3.5 py-1.5 text-xs font-medium text-white">
                  {resetNotice}
                </p>
              )}
            </div>

            {/* Animated Circular Progress Ring */}
            <div className="flex shrink-0 flex-col items-center rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-xs">
              <CircularProgressRing percentage={metrics.pilotOvercomePercent} />
              <p className="mt-3 text-xs font-semibold text-emerald-50">
                Pilot Waste Overcome
              </p>
              <p className="text-[11px] text-emerald-100/80">
                {metrics.totalWasteKg.toLocaleString()} /{" "}
                {metrics.pilotTargetKg.toLocaleString()} kg target
              </p>
            </div>
          </div>
        </section>

        {/* Key Metrics Cards */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total Waste
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#15803d]">
                <Recycle className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#15803d]">
              <AnimatedNumber value={metrics.totalWasteKg} suffix=" kg" />
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              {metrics.totalEntries} entries • {metrics.confirmedCount}{" "}
              confirmed
            </p>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Animal Feed
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#15803d]">
                <Wheat className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#15803d]">
              <AnimatedNumber value={metrics.animalFeedKg} suffix=" kg" />
            </p>
            <Link
              href="/animal-feed"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
            >
              View farm split <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Electricity
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#15803d]">
                <Zap className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#15803d]">
              <AnimatedNumber
                value={metrics.bijliKwh}
                decimals={1}
                suffix=" kWh"
              />
            </p>
            <Link
              href="/electricity"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
            >
              {metrics.bijliSharePercent}% biogas share{" "}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-yellow-300 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-yellow-700">
                Cooking Gas
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
                <Flame className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-yellow-600">
              <AnimatedNumber value={metrics.gasM3} decimals={1} suffix=" m³" />
            </p>
            <Link
              href="/cooking-gas"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-yellow-700 hover:underline"
            >
              {metrics.gasSharePercent}% biogas share{" "}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MotionCard>

          <MotionCard className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Fertilizer
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#15803d]">
                <Leaf className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#15803d]">
              <AnimatedNumber
                value={metrics.fertilizerKg}
                decimals={1}
                suffix=" kg"
              />
            </p>
            <Link
              href="/fertilizer"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
            >
              18% dry compost <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MotionCard>
        </StaggerContainer>

        {/* Biogas Allocation Control + Monthly Overcome Chart */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Biogas Split Slider */}
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <SlidersHorizontal className="h-4.5 w-4.5 text-[#15803d]" />
                  Biogas Distribution Control
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Adjust how {metrics.biogasM3.toFixed(1)} m³ of biogas is split
                  between Electricity and Cooking Gas.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="flex items-center gap-1.5 text-[#15803d]">
                  <Zap className="h-4 w-4" />
                  Electricity: {metrics.bijliSharePercent}%
                </span>
                <span className="flex items-center gap-1.5 text-yellow-600">
                  <Flame className="h-4 w-4" />
                  Cooking Gas: {metrics.gasSharePercent}%
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={5}
                aria-label="Electricity and Cooking Gas allocation slider"
                value={metrics.bijliSharePercent}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-yellow-200 accent-[#16a34a]"
              />

              <div className="flex h-3 w-full overflow-hidden rounded-full bg-yellow-300">
                <div
                  className="h-full bg-[#16a34a] transition-all duration-300"
                  style={{ width: `${metrics.bijliSharePercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/60 p-3">
                  <p className="text-[11px] font-medium text-slate-600">
                    Electricity Output
                  </p>
                  <p className="text-lg font-bold text-[#15803d]">
                    <AnimatedNumber
                      value={metrics.bijliKwh}
                      decimals={1}
                      suffix=" kWh"
                    />
                  </p>
                </div>
                <div className="rounded-2xl border border-yellow-200 bg-yellow-50/70 p-3">
                  <p className="text-[11px] font-medium text-yellow-800">
                    Cooking Gas Output
                  </p>
                  <p className="text-lg font-bold text-yellow-600">
                    <AnimatedNumber
                      value={metrics.gasM3}
                      decimals={1}
                      suffix=" m³"
                    />
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleAutoPriority}
                  className="flex-1 rounded-full bg-[#15803d] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#14532d] active:scale-95"
                >
                  Auto-Adjust by Shortage
                </button>
                <button
                  type="button"
                  onClick={handleDefaultSplit}
                  className="rounded-full border border-[#bbf7d0] bg-emerald-50 px-4 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100 active:scale-95"
                >
                  50/50 Default
                </button>
              </div>

              {splitReason && (
                <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/80 p-3 text-xs leading-relaxed text-[#14532d]">
                  {splitReason}
                </div>
              )}
            </div>
          </section>

          {/* Animated Monthly Waste Overcome Graph */}
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-3">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Monthly Waste Overcome Trend (Jan – Jun)
                </h2>
                <p className="text-xs text-slate-500">
                  Monthly waste collected (kg) and percentage of pilot target
                  diverted from Karachi landfills
                </p>
              </div>
              <Link
                href="/impact"
                className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
              >
                Full Impact Report <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={monthlyData}
                  margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    unit="%"
                    domain={[0, 100]}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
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
                    yAxisId="right"
                    dataKey="collectedKg"
                    name="Collected (kg)"
                    fill="#86efac"
                    radius={[8, 8, 0, 0]}
                    animationDuration={800}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="overcomePercent"
                    name="Overcome (%)"
                    stroke="#15803d"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#15803d" }}
                    animationDuration={950}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Scientific Estimate Disclaimer */}
        <section className="rounded-2xl border border-[#bbf7d0] bg-white/90 px-5 py-3.5 text-xs text-slate-600 shadow-xs">
          <strong className="font-semibold text-[#14532d]">
            Scientific Estimate Note:
          </strong>{" "}
          All energy and compost figures are estimates based on standard
          conversion rates: 1 tonne (1,000 kg) of{" "}
          <strong>Biogas &amp; Fertilizer</strong> waste = 100 m³ biogas; 1 m³
          biogas = 1.8 kWh electricity; dry organic fertilizer = 18% of input kg.{" "}
          <strong>Animal Feed</strong> waste is 100% allocated to livestock and
          poultry farms.
        </section>
      </div>
    </PageTransition>
  );
}
