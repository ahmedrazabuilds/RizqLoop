export type SourceType =
  | "hotel"
  | "restaurant"
  | "shadi hall"
  | "market"
  | "ghar"
  | "hostel";

export type WasteCategory = "category1" | "category2";

export interface WasteEntry {
  id: string;
  sourceName: string;
  sourceType: SourceType;
  area: string;
  kg: number;
  dateTime: string;
  ageHours: number;
  category: WasteCategory;
  weightConfirmed: boolean;
}

export interface DashboardMetrics {
  totalWasteKg: number;
  cat1Kg: number;
  cat2Kg: number;
  animalFeedKg: number;
  biogasM3: number;
  bijliKwh: number;
  gasM3: number;
  fertilizerKg: number;
  bijliSharePercent: number;
  gasSharePercent: number;
  pilotTargetKg: number;
  pilotOvercomePercent: number;
  confirmedCount: number;
  totalEntries: number;
}
