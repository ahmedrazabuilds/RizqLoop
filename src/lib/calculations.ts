import { PILOT_AREA_TARGET_KG } from "./demoData";
import { DashboardMetrics, WasteEntry } from "./types";

/**
 * Standard RizqLoop conversion estimates:
 * - Category 1 (edible): 100% -> Animal feed (never given to humans)
 * - Category 2 (non-edible): 1 tonne (1000 kg) = 100 m3 biogas
 * - Biogas split: default 50% bijli (generator), 50% chulhay ki gas
 * - 1 m3 biogas allocated to generator = 1.8 kWh bijli
 * - Organic fertilizer (dry) = 18% of Category 2 kg
 */
export function calculateDashboardMetrics(
  entries: WasteEntry[],
  bijliSharePercent = 50
): DashboardMetrics {
  const clampedShare = Math.min(100, Math.max(0, bijliSharePercent));
  const gasSharePercent = 100 - clampedShare;

  let cat1Kg = 0;
  let cat2Kg = 0;
  let confirmedCount = 0;

  for (const entry of entries) {
    if (entry.category === "category1") {
      cat1Kg += entry.kg;
    } else {
      cat2Kg += entry.kg;
    }
    if (entry.weightConfirmed) {
      confirmedCount += 1;
    }
  }

  const totalWasteKg = cat1Kg + cat2Kg;
  const animalFeedKg = cat1Kg;
  const biogasM3 = (cat2Kg / 1000) * 100;
  const bijliKwh = biogasM3 * (clampedShare / 100) * 1.8;
  const gasM3 = biogasM3 * (gasSharePercent / 100);
  const fertilizerKg = cat2Kg * 0.18;

  const pilotOvercomePercent = Math.min(
    100,
    Math.round((totalWasteKg / PILOT_AREA_TARGET_KG) * 100)
  );

  return {
    totalWasteKg,
    cat1Kg,
    cat2Kg,
    animalFeedKg,
    biogasM3,
    bijliKwh,
    gasM3,
    fertilizerKg,
    bijliSharePercent: clampedShare,
    gasSharePercent,
    pilotTargetKg: PILOT_AREA_TARGET_KG,
    pilotOvercomePercent,
    confirmedCount,
    totalEntries: entries.length,
  };
}
