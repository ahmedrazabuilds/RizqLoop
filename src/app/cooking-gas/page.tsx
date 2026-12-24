"use client";

import { Flame } from "lucide-react";
import OutputDetailPage from "@/components/OutputDetailPage";
import {
  calculateDashboardMetrics,
  calculateOutputTracking,
} from "@/lib/calculations";
import { useBijliShare, useWasteEntries } from "@/lib/storage";

export default function CookingGasPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  return (
    <OutputDetailPage
      routeKey="cooking-gas"
      title="Cooking Gas"
      subtitle="Clean biogas piped to community kitchens and low-pressure households across Karachi."
      icon={<Flame className="h-5 w-5" />}
      totalValue={metrics.gasM3}
      unit="m³"
      decimals={1}
      accent="yellow"
      sourceNote={`Currently allocating ${metrics.gasSharePercent}% of ${metrics.biogasM3.toFixed(1)} m³ biogas directly to Cooking Gas.`}
      rows={tracking.gasRows}
    />
  );
}
