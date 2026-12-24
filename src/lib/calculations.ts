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

export interface OutputAllocationRow {
  destination: string;
  areaOrType: string;
  sharePercent: number;
  amount: number;
  unit: string;
}

export interface OutputTrackingData {
  bijliRows: OutputAllocationRow[];
  gasRows: OutputAllocationRow[];
  fertilizerRows: OutputAllocationRow[];
  animalFeedRows: OutputAllocationRow[];
}

function allocateByShares(
  total: number,
  unit: string,
  targets: Array<{ destination: string; areaOrType: string; sharePercent: number }>
): OutputAllocationRow[] {
  return targets.map((t) => ({
    destination: t.destination,
    areaOrType: t.areaOrType,
    sharePercent: t.sharePercent,
    amount: (total * t.sharePercent) / 100,
    unit,
  }));
}

export function calculateOutputTracking(
  metrics: DashboardMetrics
): OutputTrackingData {
  return {
    bijliRows: allocateByShares(metrics.bijliKwh, "kWh", [
      {
        destination: "Korangi Microgrid & Clinic",
        areaOrType: "Korangi (High Load-Shedding)",
        sharePercent: 40,
      },
      {
        destination: "Lyari Welfare Center & Streetlights",
        areaOrType: "Lyari (High Load-Shedding)",
        sharePercent: 30,
      },
      {
        destination: "Saddar Pilot Block",
        areaOrType: "Saddar",
        sharePercent: 18,
      },
      {
        destination: "Gulshan-e-Iqbal Community Hub",
        areaOrType: "Gulshan-e-Iqbal",
        sharePercent: 12,
      },
    ]),
    gasRows: allocateByShares(metrics.gasM3, "m³", [
      {
        destination: "Lyari Community Kitchen & Homes",
        areaOrType: "Lyari",
        sharePercent: 45,
      },
      {
        destination: "Korangi Workers Colony",
        areaOrType: "Korangi",
        sharePercent: 35,
      },
      {
        destination: "Saddar & F.B. Area Pilot Homes",
        areaOrType: "Saddar / F.B. Area",
        sharePercent: 20,
      },
    ]),
    fertilizerRows: allocateByShares(metrics.fertilizerKg, "kg", [
      {
        destination: "Malir Organic Vegetable Farm",
        areaOrType: "Farm (Malir)",
        sharePercent: 45,
      },
      {
        destination: "Clifton & DHA Green Belt Nursery",
        areaOrType: "Nursery (Clifton/DHA)",
        sharePercent: 30,
      },
      {
        destination: "Karachi University Botanical Nursery",
        areaOrType: "Nursery (Gulshan)",
        sharePercent: 25,
      },
    ]),
    animalFeedRows: allocateByShares(metrics.animalFeedKg, "kg", [
      {
        destination: "Landhi Cattle Colony (Bhains Colony)",
        areaOrType: "Cattle Farm (Landhi)",
        sharePercent: 55,
      },
      {
        destination: "Gadap Town Poultry & Dairy Farm",
        areaOrType: "Poultry & Dairy (Gadap)",
        sharePercent: 30,
      },
      {
        destination: "Bin Qasim Livestock Farm",
        areaOrType: "Livestock Farm (Bin Qasim)",
        sharePercent: 15,
      },
    ]),
  };
}

export interface MonthlyOvercomePoint {
  month: string;
  collectedKg: number;
  overcomePercent: number;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const MONTHLY_PILOT_TARGET_KG = 2000;

export function getMonthlyOvercomeData(
  entries: WasteEntry[]
): MonthlyOvercomePoint[] {
  const totals = [0, 0, 0, 0, 0, 0];

  for (const entry of entries) {
    const parsed = new Date(entry.dateTime);
    const monthIndex = Number.isNaN(parsed.getTime()) ? 5 : parsed.getMonth();
    const clampedIndex = monthIndex >= 0 && monthIndex <= 5 ? monthIndex : 5;
    totals[clampedIndex] += entry.kg;
  }

  return MONTH_NAMES.map((month, idx) => {
    const collectedKg = Math.round(totals[idx]);
    const overcomePercent = Math.min(
      100,
      Math.round((collectedKg / MONTHLY_PILOT_TARGET_KG) * 100)
    );
    return { month, collectedKg, overcomePercent };
  });
}

export interface MonthlyImpactRow {
  month: string;
  collectedKg: number;
  overcomePercent: number;
  animalFeedKg: number;
  biogasM3: number;
  electricityKwh: number;
  cookingGasM3: number;
  fertilizerKg: number;
  co2SavedKg: number;
}

/**
 * Standard estimate: ~1.9 kg CO2e prevented per kg of food waste diverted
 * from open landfills (avoided methane emissions).
 */
export const CO2_SAVED_PER_KG = 1.9;

export function getMonthlyImpactBreakdown(
  entries: WasteEntry[],
  bijliSharePercent: number
): MonthlyImpactRow[] {
  const clampedShare = Math.min(100, Math.max(0, bijliSharePercent));
  const cat1Totals = [0, 0, 0, 0, 0, 0];
  const cat2Totals = [0, 0, 0, 0, 0, 0];

  for (const entry of entries) {
    const parsed = new Date(entry.dateTime);
    const monthIndex = Number.isNaN(parsed.getTime()) ? 5 : parsed.getMonth();
    const idx = monthIndex >= 0 && monthIndex <= 5 ? monthIndex : 5;
    if (entry.category === "category1") {
      cat1Totals[idx] += entry.kg;
    } else {
      cat2Totals[idx] += entry.kg;
    }
  }

  return MONTH_NAMES.map((month, idx) => {
    const animalFeedKg = Math.round(cat1Totals[idx]);
    const cat2Kg = cat2Totals[idx];
    const collectedKg = Math.round(animalFeedKg + cat2Kg);
    const overcomePercent = Math.min(
      100,
      Math.round((collectedKg / MONTHLY_PILOT_TARGET_KG) * 100)
    );
    const biogasM3 = (cat2Kg / 1000) * 100;
    const electricityKwh = biogasM3 * (clampedShare / 100) * 1.8;
    const cookingGasM3 = biogasM3 * ((100 - clampedShare) / 100);
    const fertilizerKg = cat2Kg * 0.18;
    const co2SavedKg = Math.round(collectedKg * CO2_SAVED_PER_KG);

    return {
      month,
      collectedKg,
      overcomePercent,
      animalFeedKg,
      biogasM3,
      electricityKwh,
      cookingGasM3,
      fertilizerKg,
      co2SavedKg,
    };
  });
}

export interface SourceLeaderboardRow {
  sourceName: string;
  sourceType: WasteEntry["sourceType"];
  area: string;
  totalKg: number;
  entryCount: number;
  animalFeedKg: number;
  biogasKg: number;
  confirmedCount: number;
  points: number;
  entries: WasteEntry[];
}

export function getSourceLeaderboard(
  entries: WasteEntry[]
): SourceLeaderboardRow[] {
  const map = new Map<string, SourceLeaderboardRow>();

  for (const entry of entries) {
    const key = entry.sourceName.trim().toLowerCase();
    const existing = map.get(key);
    const isFeed = entry.category === "category1";

    if (!existing) {
      map.set(key, {
        sourceName: entry.sourceName,
        sourceType: entry.sourceType,
        area: entry.area,
        totalKg: entry.kg,
        entryCount: 1,
        animalFeedKg: isFeed ? entry.kg : 0,
        biogasKg: isFeed ? 0 : entry.kg,
        confirmedCount: entry.weightConfirmed ? 1 : 0,
        points: Math.round(entry.kg + (entry.weightConfirmed ? 50 : 0)),
        entries: [entry],
      });
    } else {
      existing.totalKg += entry.kg;
      existing.entryCount += 1;
      if (isFeed) {
        existing.animalFeedKg += entry.kg;
      } else {
        existing.biogasKg += entry.kg;
      }
      if (entry.weightConfirmed) {
        existing.confirmedCount += 1;
      }
      existing.points = Math.round(
        existing.totalKg + existing.confirmedCount * 50
      );
      existing.entries.push(entry);
    }
  }

  return Array.from(map.values()).sort((a, b) => b.totalKg - a.totalKg);
}

