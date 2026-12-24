import { OutputAllocationRow, OutputTrackingData } from "@/lib/calculations";
import { DashboardMetrics } from "@/lib/types";

interface TrackingCardProps {
  title: string;
  subtitle: string;
  rows: OutputAllocationRow[];
  totalFormatted: string;
  accent?: "green" | "yellow";
}

function TrackingCard({
  title,
  subtitle,
  rows,
  totalFormatted,
  accent = "green",
}: TrackingCardProps) {
  const isYellow = accent === "yellow";

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-sm ${
        isYellow ? "border-yellow-300" : "border-[#bbf7d0]"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
            isYellow
              ? "bg-yellow-100 text-yellow-800"
              : "bg-emerald-100 text-[#14532d]"
          }`}
        >
          Total: {totalFormatted}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-emerald-100 text-[11px] uppercase text-slate-500">
              <th className="py-2 pr-3">Jagah / Farm</th>
              <th className="py-2 pr-3">Area / Type</th>
              <th className="py-2 pr-3 text-right">Hissa</th>
              <th className="py-2 text-right">Miqdar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {rows.map((row) => (
              <tr key={row.destination} className="hover:bg-emerald-50/40">
                <td className="py-2.5 pr-3 font-medium text-slate-900">
                  {row.destination}
                </td>
                <td className="py-2.5 pr-3 text-slate-600">
                  {row.areaOrType}
                </td>
                <td className="py-2.5 pr-3 text-right text-slate-600">
                  {row.sharePercent}%
                </td>
                <td
                  className={`py-2.5 text-right font-bold ${
                    isYellow ? "text-yellow-600" : "text-[#15803d]"
                  }`}
                >
                  {row.amount.toFixed(1)} {row.unit}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-emerald-100 bg-emerald-50/40 font-bold">
              <td className="py-2 pr-3 text-slate-900" colSpan={2}>
                Kul Total (Dashboard se Match)
              </td>
              <td className="py-2 pr-3 text-right text-slate-700">100%</td>
              <td
                className={`py-2 text-right ${
                  isYellow ? "text-yellow-700" : "text-[#14532d]"
                }`}
              >
                {totalFormatted}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default function OutputTrackingSection({
  tracking,
  metrics,
}: {
  tracking: OutputTrackingData;
  metrics: DashboardMetrics;
}) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Output Tracking — Kahan Kya Use Hua
        </h2>
        <p className="text-xs text-slate-600">
          Bijli aur gas ka area-wise hisaab, aur fertilizer/animal feed ke
          farms — har table ka total upar dashboard numbers se 100% match karta
          hai.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TrackingCard
          title="Bijli Taqseem (Areas)"
          subtitle="Generator se bani bijli kin areas mein use hui"
          rows={tracking.bijliRows}
          totalFormatted={`${metrics.bijliKwh.toFixed(1)} kWh`}
          accent="green"
        />

        <TrackingCard
          title="Chulhay ki Gas Taqseem (Areas)"
          subtitle="Direct biogas cooking gas kin areas mein gayi"
          rows={tracking.gasRows}
          totalFormatted={`${metrics.gasM3.toFixed(1)} m³`}
          accent="yellow"
        />

        <TrackingCard
          title="Organic Fertilizer (Farms & Nurseries)"
          subtitle="Digestion se bacha dry khaad kahan gaya"
          rows={tracking.fertilizerRows}
          totalFormatted={`${metrics.fertilizerKg.toFixed(1)} kg`}
          accent="green"
        />

        <TrackingCard
          title="Animal Feed (Cattle & Poultry Farms)"
          subtitle="Category 1 khana sirf janwaron ke farms par gaya"
          rows={tracking.animalFeedRows}
          totalFormatted={`${metrics.animalFeedKg.toFixed(1)} kg`}
          accent="green"
        />
      </div>
    </section>
  );
}
