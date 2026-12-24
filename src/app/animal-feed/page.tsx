"use client";

import { Wheat } from "lucide-react";
import OutputDetailPage from "@/components/OutputDetailPage";
import {
  calculateDashboardMetrics,
  calculateOutputTracking,
} from "@/lib/calculations";
import { useBijliShare, useWasteEntries } from "@/lib/storage";

export default function AnimalFeedPage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();
  const metrics = calculateDashboardMetrics(entries, bijliShare);
  const tracking = calculateOutputTracking(metrics);

  return (
    <OutputDetailPage
      routeKey="animal-feed"
      title="Animal Feed"
      subtitle="Edible surplus food converted 100% into cattle and poultry feed — never served on human plates."
      icon={<Wheat className="h-5 w-5" />}
      totalValue={metrics.animalFeedKg}
      unit="kg"
      decimals={1}
      accent="green"
      sourceNote="100% of edible surplus (Animal Feed stream) is processed into hygienic livestock & poultry feed."
      rows={tracking.animalFeedRows}
    />
  );
}
