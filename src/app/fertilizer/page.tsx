"use client";

import { Leaf } from "lucide-react";
import OutputDetailPage from "@/components/OutputDetailPage";
import {
  calculateDashboardMetrics,
  calculateOutputTracking,
} from "@/lib/calculations";
import { useBijliShare, useWasteEntries } from "@/lib/storage";

export default function FertilizerPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  return (
    <OutputDetailPage
      routeKey="fertilizer"
      title="Organic Fertilizer"
      subtitle="Nutrient-rich dry compost recovered after anaerobic digestion (18% of Biogas & Fertilizer waste)."
      icon={<Leaf className="h-5 w-5" />}
      totalValue={metrics.fertilizerKg}
      unit="kg"
      decimals={1}
      accent="green"
      sourceNote={`Recovered from ${metrics.cat2Kg.toLocaleString()} kg of Biogas & Fertilizer input at an 18% dry yield.`}
      rows={tracking.fertilizerRows}
    />
  );
}
