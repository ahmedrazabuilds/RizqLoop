"use client";

import { ReactNode } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { OutputAllocationRow } from "@/lib/calculations";

interface OutputDetailPageProps {
  routeKey: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  totalValue: number;
  unit: string;
  decimals?: number;
  accent?: "green" | "yellow";
  sourceNote: string;
  rows: OutputAllocationRow[];
  extraSection?: ReactNode;
}

export default function OutputDetailPage({
  routeKey,
  title,
  subtitle,
  icon,
  totalValue,
  unit,
  decimals = 1,
  accent = "green",
  sourceNote,
  rows,
  extraSection,
}: OutputDetailPageProps) {
  const isYellow = accent === "yellow";
  const barColor = isYellow ? "#ca8a04" : "#16a34a";

  const chartData = rows.map((r) => ({
    name: r.destination.split(" ").slice(0, 2).join(" "),
    amount: Number(r.amount.toFixed(decimals)),
    share: r.sharePercent,
  }));

  return (
    <PageTransition routeKey={routeKey}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isYellow
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-emerald-100 text-[#15803d]"
                }`}
              >
                {icon}
              </span>
              {title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          </div>
          <Link
            href="/"
            className="inline-flex w-fit items-center justify-center rounded-full border border-[#bbf7d0] bg-white px-4 py-2 text-sm font-semibold text-[#15803d] shadow-xs transition hover:bg-emerald-50"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Big KPI Summary Card */}
        <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <MotionCard
            className={`rounded-3xl border bg-white p-6 shadow-sm md:col-span-2 ${
              isYellow ? "border-yellow-300" : "border-[#bbf7d0]"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Generated (Matches Dashboard)
            </p>
            <p
              className={`mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl ${
                isYellow ? "text-yellow-600" : "text-[#15803d]"
              }`}
            >
              <AnimatedNumber
                value={totalValue}
                decimals={decimals}
                suffix={` ${unit}`}
              />
            </p>
            <p className="mt-2 text-xs text-slate-600">{sourceNote}</p>
          </MotionCard>

          <MotionCard className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Active Destinations
            </p>
            <p className="mt-2 text-4xl font-extrabold text-[#15803d]">
              {rows.length}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              Verified Karachi pilot distribution points receiving 100% of this
              output.
            </p>
          </MotionCard>
        </StaggerContainer>

        {extraSection}

        {/* Chart + Table */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section
            className={`rounded-3xl border bg-white p-6 shadow-sm lg:col-span-2 ${
              isYellow ? "border-yellow-300" : "border-[#bbf7d0]"
            }`}
          >
            <h2 className="text-base font-bold text-slate-900">
              Distribution Chart
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Allocation breakdown ({unit})
            </p>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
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
                      borderColor: isYellow ? "#fde047" : "#bbf7d0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="amount"
                    name={`Amount (${unit})`}
                    fill={barColor}
                    radius={[8, 8, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section
            className={`rounded-3xl border bg-white p-6 shadow-sm lg:col-span-3 ${
              isYellow ? "border-yellow-300" : "border-[#bbf7d0]"
            }`}
          >
            <h2 className="text-base font-bold text-slate-900">
              Allocation Breakdown
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Exact quantities delivered per location
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-100 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-4">Destination</th>
                    <th className="py-2.5 pr-4">Area / Type</th>
                    <th className="py-2.5 pr-4 text-right">Share</th>
                    <th className="py-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row) => (
                    <tr
                      key={row.destination}
                      className="transition-colors hover:bg-emerald-50/40"
                    >
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {row.destination}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {row.areaOrType}
                      </td>
                      <td className="py-3 pr-4 text-right">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isYellow
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-emerald-100 text-[#14532d]"
                          }`}
                        >
                          {row.sharePercent}%
                        </span>
                      </td>
                      <td
                        className={`py-3 text-right font-bold ${
                          isYellow ? "text-yellow-600" : "text-[#15803d]"
                        }`}
                      >
                        {row.amount.toFixed(decimals)} {row.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-emerald-100 bg-emerald-50/40 font-bold">
                    <td className="py-3 pr-4 text-slate-900" colSpan={2}>
                      Total (Matches Dashboard)
                    </td>
                    <td className="py-3 pr-4 text-right text-slate-700">
                      100%
                    </td>
                    <td
                      className={`py-3 text-right ${
                        isYellow ? "text-yellow-700" : "text-[#14532d]"
                      }`}
                    >
                      {totalValue.toFixed(decimals)} {unit}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
