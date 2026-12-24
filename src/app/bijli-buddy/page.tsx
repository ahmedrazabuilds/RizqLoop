"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  BellRing,
  Calculator,
  Clock,
  Lightbulb,
  Sparkles,
  TrendingDown,
  Zap,
} from "lucide-react";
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
import { calculateDashboardMetrics } from "@/lib/calculations";
import { KARACHI_AREAS } from "@/lib/demoData";
import { saveBijliShare, useBijliShare, useWasteEntries } from "@/lib/storage";

interface AreaSchedule {
  hoursPerDay: number;
  status: "High Outage" | "Moderate Outage" | "Low Outage";
  slots: string[];
  reminder: string;
  isPriority: boolean;
}

const AREA_SCHEDULES: Record<string, AreaSchedule> = {
  Korangi: {
    hoursPerDay: 10,
    status: "High Outage",
    slots: ["07:00 AM – 10:00 AM", "01:30 PM – 05:00 PM", "09:00 PM – 12:30 AM"],
    reminder:
      "High outage alert: Charge UPS/batteries before 1:00 PM and avoid running heavy loads during peak evening hours.",
    isPriority: true,
  },
  Lyari: {
    hoursPerDay: 11,
    status: "High Outage",
    slots: ["06:30 AM – 10:00 AM", "02:00 PM – 05:30 PM", "08:30 PM – 12:30 AM"],
    reminder:
      "High outage alert: Run water pump and washing machine between 10:00 AM – 2:00 PM when grid power is active.",
    isPriority: true,
  },
  "North Nazimabad": {
    hoursPerDay: 6,
    status: "Moderate Outage",
    slots: ["09:00 AM – 11:30 AM", "04:00 PM – 06:30 PM", "11:00 PM – 12:00 AM"],
    reminder:
      "Reminder: Afternoon outage starts at 4:00 PM. Pre-cool rooms before 3:30 PM to reduce AC load.",
    isPriority: false,
  },
  "F.B. Area": {
    hoursPerDay: 6,
    status: "Moderate Outage",
    slots: ["08:30 AM – 11:00 AM", "03:30 PM – 06:00 PM", "10:30 PM – 11:30 PM"],
    reminder:
      "Reminder: Afternoon load-shedding window is 3:30 PM – 6:00 PM. Plan ironing and laundry in the morning.",
    isPriority: false,
  },
  "Gulshan-e-Iqbal": {
    hoursPerDay: 5,
    status: "Moderate Outage",
    slots: ["10:00 AM – 12:00 PM", "04:30 PM – 06:30 PM", "11:30 PM – 12:30 AM"],
    reminder:
      "Reminder: Peak tariff hours are 6:00 PM – 10:00 PM. Shift heavy appliances to daylight hours.",
    isPriority: false,
  },
  Saddar: {
    hoursPerDay: 4,
    status: "Moderate Outage",
    slots: ["11:00 AM – 01:00 PM", "05:00 PM – 07:00 PM"],
    reminder:
      "Reminder: Evening outage window is 5:00 PM – 7:00 PM. Keep backup lights charged.",
    isPriority: false,
  },
  Clifton: {
    hoursPerDay: 2,
    status: "Low Outage",
    slots: ["02:00 PM – 04:00 PM (Scheduled Maintenance)"],
    reminder:
      "Low outage zone: Focus on off-peak AC scheduling (26°C) to cut monthly bills by up to 25%.",
    isPriority: false,
  },
  DHA: {
    hoursPerDay: 2,
    status: "Low Outage",
    slots: ["01:00 PM – 03:00 PM (Scheduled Maintenance)"],
    reminder:
      "Low outage zone: Use inverter AC eco-mode and LED timers to avoid higher K-Electric tariff slabs.",
    isPriority: false,
  },
};

interface ApplianceInput {
  key: string;
  label: string;
  watts: number;
  count: number;
  hoursPerDay: number;
}

const DEFAULT_APPLIANCES: ApplianceInput[] = [
  { key: "ac", label: "Air Conditioner (1.5 Ton)", watts: 1500, count: 1, hoursPerDay: 6 },
  { key: "fridge", label: "Refrigerator", watts: 200, count: 1, hoursPerDay: 18 },
  { key: "fan", label: "Ceiling Fans", watts: 75, count: 4, hoursPerDay: 14 },
  { key: "lights", label: "LED Lights", watts: 12, count: 8, hoursPerDay: 8 },
  { key: "washer", label: "Washing Machine", watts: 500, count: 1, hoursPerDay: 1 },
];

function estimateMonthlyBillPkr(unitsKwh: number): number {
  if (unitsKwh <= 100) return unitsKwh * 22;
  if (unitsKwh <= 200) return 100 * 22 + (unitsKwh - 100) * 32;
  if (unitsKwh <= 300) return 100 * 22 + 100 * 32 + (unitsKwh - 200) * 40;
  return 100 * 22 + 100 * 32 + 100 * 40 + (unitsKwh - 300) * 52;
}

export default function BijliBuddyPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const metrics = calculateDashboardMetrics(entries, bijliShare);

  const [selectedArea, setSelectedArea] = useState<string>("Korangi");
  const [appliances, setAppliances] =
    useState<ApplianceInput[]>(DEFAULT_APPLIANCES);

  const schedule = AREA_SCHEDULES[selectedArea] ?? AREA_SCHEDULES.Korangi;

  const updateAppliance = (
    key: string,
    field: "count" | "hoursPerDay",
    value: number
  ) => {
    const safeVal = Math.max(0, value);
    setAppliances((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, [field]: safeVal } : item
      )
    );
  };

  const breakdown = useMemo(() => {
    return appliances.map((item) => {
      const monthlyKwh =
        (item.watts * item.count * item.hoursPerDay * 30) / 1000;
      return {
        ...item,
        monthlyKwh: Number(monthlyKwh.toFixed(1)),
      };
    });
  }, [appliances]);

  const totalMonthlyKwh = useMemo(
    () => breakdown.reduce((sum, item) => sum + item.monthlyKwh, 0),
    [breakdown]
  );

  const estimatedBillPkr = useMemo(
    () => Math.round(estimateMonthlyBillPkr(totalMonthlyKwh)),
    [totalMonthlyKwh]
  );

  const acUnits = breakdown.find((a) => a.key === "ac")?.monthlyKwh ?? 0;
  const fanUnits = breakdown.find((a) => a.key === "fan")?.monthlyKwh ?? 0;

  const savingTips = [
    {
      title: "Set AC to 26°C instead of 20°C & clean filters",
      detail:
        "Reduces compressor runtime by ~25% without losing comfort in Karachi heat.",
      savingsPkr: Math.round(acUnits * 0.25 * 45),
    },
    {
      title: "Switch standard ceiling fans to 30W Inverter BLDC fans",
      detail:
        "Cuts fan electricity use by 60% (75W → 30W) across 14+ daily running hours.",
      savingsPkr: Math.round(fanUnits * 0.6 * 42),
    },
    {
      title: "Avoid heavy appliances during 6:00 PM – 10:00 PM peak hours",
      detail:
        "Run washing machines and water pumps in daylight to avoid peak-hour surcharges.",
      savingsPkr: 1850,
    },
    {
      title: "Unplug idle chargers, TV boxes & microwave standby loads",
      detail:
        "Eliminates phantom standby draw that quietly adds 15–25 kWh every month.",
      savingsPkr: 950,
    },
  ].sort((a, b) => b.savingsPkr - a.savingsPkr);

  return (
    <PageTransition routeKey="bijli-buddy">
      <div className="space-y-8">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900">
            <Lightbulb className="h-6 w-6 text-[#15803d]" />
            Bijli Buddy — Power at Home
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Karachi load-shedding schedules, monthly electricity bill estimator,
            and high-impact energy-saving actions.
          </p>
        </div>

        {/* Area Load-Shedding Schedule + Priority Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <Clock className="h-4.5 w-4.5 text-[#15803d]" />
                  Area Load-Shedding Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Select your Karachi neighborhood to view outage windows and
                  reminders
                </p>
              </div>
              <select
                aria-label="Select Karachi Area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#16a34a]"
              >
                {KARACHI_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  schedule.status === "High Outage"
                    ? "bg-rose-100 text-rose-700"
                    : schedule.status === "Moderate Outage"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-emerald-100 text-[#14532d]"
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                {schedule.status} • {schedule.hoursPerDay} hrs/day
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {schedule.slots.map((slot) => (
                <div
                  key={slot}
                  className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3 text-xs font-semibold text-slate-800"
                >
                  {slot}
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-yellow-200 bg-yellow-50/80 p-3.5 text-xs text-yellow-900">
              <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
              <span>{schedule.reminder}</span>
            </div>
          </section>

          {/* Priority Card */}
          <section className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#14532d] via-[#15803d] to-[#15a249] p-6 text-white shadow-md">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-50">
                <Zap className="h-3.5 w-3.5" />
                RizqLoop Biogas Grid Support
              </span>
              <h2 className="text-xl font-bold">
                {schedule.isPriority
                  ? `${selectedArea} is a Priority Zone`
                  : `${selectedArea} Grid Status`}
              </h2>
              <p className="text-xs leading-relaxed text-emerald-50/90">
                {schedule.isPriority
                  ? `Because ${selectedArea} faces ${schedule.hoursPerDay} hrs/day of load-shedding, RizqLoop allocates extra biogas electricity here.`
                  : `${selectedArea} has lower outage hours, so RizqLoop directs 70% of biogas electricity to Korangi & Lyari microgrids.`}
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-white/15 p-3.5 ring-1 ring-white/20">
                <p className="text-[11px] uppercase text-emerald-100">
                  Total System Electricity
                </p>
                <p className="text-2xl font-extrabold">
                  {metrics.bijliKwh.toFixed(1)} kWh ({metrics.bijliSharePercent}
                  %)
                </p>
              </div>
              <button
                type="button"
                onClick={() => saveBijliShare(75)}
                className="w-full rounded-full bg-white px-4 py-2 text-xs font-bold text-[#14532d] shadow-xs transition hover:bg-emerald-50"
              >
                Boost Electricity Share to 75%
              </button>
            </div>
          </section>
        </div>

        {/* Monthly Bill Estimator */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-3">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Calculator className="h-4.5 w-4.5 text-[#15803d]" />
              Home Appliances Monthly Bill Estimator
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Adjust appliance counts and daily usage hours to estimate your
              monthly kWh and PKR bill.
            </p>

            <div className="mt-4 space-y-3">
              {appliances.map((item) => (
                <div
                  key={item.key}
                  className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/30 p-3.5 sm:grid-cols-4"
                >
                  <div className="sm:col-span-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ~{item.watts}W per unit
                    </p>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Qty
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={item.count}
                      onChange={(e) =>
                        updateAppliance(
                          item.key,
                          "count",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 outline-none focus:border-[#16a34a]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Hours / Day
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={24}
                      value={item.hoursPerDay}
                      onChange={(e) =>
                        updateAppliance(
                          item.key,
                          "hoursPerDay",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 outline-none focus:border-[#16a34a]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bill Summary & Appliance Chart */}
          <section className="space-y-4 rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm lg:col-span-2">
            <div className="rounded-2xl border border-[#bbf7d0] bg-emerald-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Estimated Monthly Bill
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#15803d]">
                PKR <AnimatedNumber value={estimatedBillPkr} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">
                Estimated usage:{" "}
                <strong className="text-[#14532d]">
                  {totalMonthlyKwh.toFixed(1)} kWh / month
                </strong>
              </p>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={breakdown}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="key"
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
                  <Bar
                    dataKey="monthlyKwh"
                    name="Monthly kWh"
                    fill="#16a34a"
                    radius={[6, 6, 0, 0]}
                    animationDuration={700}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Highest-Impact Saving Tips */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <TrendingDown className="h-5 w-5 text-[#15803d]" />
            Top Money-Saving Changes for Your Home
          </h2>

          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {savingTips.map((tip) => (
              <MotionCard
                key={tip.title}
                className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#15803d]" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {tip.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {tip.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#14532d]">
                    Save ~PKR {tip.savingsPkr.toLocaleString()}/mo
                  </span>
                </div>
              </MotionCard>
            ))}
          </StaggerContainer>
        </section>

        {/* Estimate Note */}
        <section className="rounded-2xl border border-[#bbf7d0] bg-white px-5 py-3.5 text-xs text-slate-600 shadow-xs">
          <strong className="font-semibold text-[#14532d]">
            Estimate Note:
          </strong>{" "}
          Load-shedding schedules and monthly PKR bill calculations are
          illustrative Karachi pilot estimates based on average appliance
          wattage and tiered tariff slabs.
        </section>
      </div>
    </PageTransition>
  );
}
