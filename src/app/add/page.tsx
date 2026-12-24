"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { KARACHI_AREAS, SOURCE_TYPE_LABELS } from "@/lib/demoData";
import { saveWasteEntries, useBijliShare, useWasteEntries } from "@/lib/storage";
import { SourceType, WasteCategory, WasteEntry } from "@/lib/types";

function getLocalDateTimeDefault(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 16);
}

export default function AddWastePage() {
  const entries = useWasteEntries();
  const bijliShare = useBijliShare();

  const [sourceName, setSourceName] = useState("");
  const [sourceType, setSourceType] = useState<SourceType>("restaurant");
  const [selectedArea, setSelectedArea] = useState<string>(KARACHI_AREAS[0]);
  const [customArea, setCustomArea] = useState("");
  const [kg, setKg] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [ageHours, setAgeHours] = useState("4");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDateTime((prev) => prev || getLocalDateTimeDefault());
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  const [category, setCategory] = useState<WasteCategory>("category1");
  const [weightConfirmed, setWeightConfirmed] = useState<boolean>(true);
  const [error, setError] = useState("");
  const [savedEntry, setSavedEntry] = useState<WasteEntry | null>(null);

  const numericKg = Number(kg) || 0;
  const numericAge = Number(ageHours) || 0;
  const previewBiogas = category === "category2" ? (numericKg / 1000) * 100 : 0;
  const previewBijli = previewBiogas * (bijliShare / 100) * 1.8;
  const previewGas = previewBiogas * ((100 - bijliShare) / 100);
  const previewFertilizer = category === "category2" ? numericKg * 0.18 : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSavedEntry(null);

    const trimmedName = sourceName.trim();
    const finalArea =
      selectedArea === "Other" ? customArea.trim() : selectedArea;

    if (!trimmedName) {
      setError("Source ka naam likhein.");
      return;
    }
    if (!finalArea) {
      setError("Area ka naam likhein.");
      return;
    }
    if (!Number.isFinite(numericKg) || numericKg <= 0) {
      setError("Wazan (kg) 0 se zyada hona chahiye.");
      return;
    }
    if (!Number.isFinite(numericAge) || numericAge < 0) {
      setError("Khana kitni der purana hai (hours) sahi darj karein.");
      return;
    }

    const newEntry: WasteEntry = {
      id: `entry-${Date.now()}`,
      sourceName: trimmedName,
      sourceType,
      area: finalArea,
      kg: Math.round(numericKg * 10) / 10,
      dateTime,
      ageHours: numericAge,
      category,
      weightConfirmed,
    };

    saveWasteEntries([newEntry, ...entries]);
    setSavedEntry(newEntry);
    setSourceName("");
    setKg("");
    setCustomArea("");
    setDateTime(getLocalDateTimeDefault());
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Waste Add Karo</h1>
          <p className="text-sm text-slate-600">
            Karachi ke hotel, restaurant, shadi hall, market, ghar ya hostel se
            waste entry darj karein.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl border border-[#bbf7d0] bg-white px-4 py-2 text-sm font-semibold text-[#15803d] hover:bg-emerald-50"
        >
          ← Dashboard Par Jayein
        </Link>
      </div>

      {savedEntry && (
        <div className="rounded-2xl border border-[#86efac] bg-emerald-50 p-4 text-sm text-[#14532d]">
          <p className="font-semibold">
            Entry save ho gayi! ({savedEntry.sourceName} — {savedEntry.kg} kg,{" "}
            {savedEntry.area})
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Dashboard ke numbers aur Sources list update ho chuki hai.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/"
              className="rounded-lg bg-[#15803d] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14532d]"
            >
              Dashboard Check Karein
            </Link>
            <Link
              href="/sources"
              className="rounded-lg border border-[#86efac] bg-white px-3 py-1.5 text-xs font-semibold text-[#15803d] hover:bg-emerald-100"
            >
              Sources List Dekhein
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm sm:p-6 lg:col-span-2"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sourceName"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Source ka Naam *
              </label>
              <input
                id="sourceName"
                type="text"
                required
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                placeholder="Maslan: Pearl Continental, Student Biryani"
                className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div>
              <label
                htmlFor="sourceType"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Source Type *
              </label>
              <select
                id="sourceType"
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value as SourceType)}
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              >
                {Object.entries(SOURCE_TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="area"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Karachi Area *
              </label>
              <select
                id="area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              >
                {KARACHI_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
                <option value="Other">Other Area...</option>
              </select>
              {selectedArea === "Other" && (
                <input
                  type="text"
                  value={customArea}
                  onChange={(e) => setCustomArea(e.target.value)}
                  placeholder="Area ka naam likhein (e.g. Tariq Road)"
                  className="mt-2 w-full rounded-xl border border-emerald-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#16a34a]"
                />
              )}
            </div>

            <div>
              <label
                htmlFor="kg"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Wazan / Weight (kg) *
              </label>
              <input
                id="kg"
                type="number"
                min="0.5"
                step="0.5"
                required
                value={kg}
                onChange={(e) => setKg(e.target.value)}
                placeholder="Maslan: 150"
                className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="dateTime"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Date aur Time *
              </label>
              <input
                id="dateTime"
                type="datetime-local"
                required
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div>
              <label
                htmlFor="ageHours"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Khana Kitni Der Purana Hai (Hours) *
              </label>
              <input
                id="ageHours"
                type="number"
                min="0"
                max="168"
                required
                value={ageHours}
                onChange={(e) => setAgeHours(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-emerald-200"
              />
              <p
                className={`mt-1 text-xs ${
                  numericAge > 6 ? "text-yellow-700 font-medium" : "text-slate-500"
                }`}
              >
                {numericAge > 6
                  ? "Safety Check: 6 ghante se purana khana Category 2 (Biogas) mein dalna mehfooz hai."
                  : "Safety Check: Fresh / 6 ghante ke andar — Animal Feed (Cat 1) ke liye suitable ho sakta hai."}
              </p>
            </div>
          </div>

          {/* Category Select */}
          <div>
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Category Select Karein *
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`cursor-pointer rounded-xl border p-3.5 transition ${
                  category === "category1"
                    ? "border-[#16a34a] bg-emerald-50 ring-2 ring-emerald-200"
                    : "border-slate-200 hover:border-emerald-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="category"
                    value="category1"
                    checked={category === "category1"}
                    onChange={() => setCategory("category1")}
                    className="accent-[#16a34a]"
                  />
                  <span className="text-sm font-bold text-[#14532d]">
                    Category 1 (Khanay ke Qabil)
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Sirf Animal Feed banta hai. Insano ko nahi diya jata.
                </p>
              </label>

              <label
                className={`cursor-pointer rounded-xl border p-3.5 transition ${
                  category === "category2"
                    ? "border-yellow-500 bg-yellow-50/70 ring-2 ring-yellow-200"
                    : "border-slate-200 hover:border-yellow-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="category"
                    value="category2"
                    checked={category === "category2"}
                    onChange={() => setCategory("category2")}
                    className="accent-yellow-600"
                  />
                  <span className="text-sm font-bold text-yellow-800">
                    Category 2 (Khanay ke Qabil Nahi)
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Anaerobic digestion se Biogas, Bijli, Gas aur Khaad banti hai.
                </p>
              </label>
            </div>
          </div>

          {/* Volunteer Weight Confirm */}
          <div className="flex flex-col gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Volunteer ka Weight Confirm *
              </p>
              <p className="text-xs text-slate-600">
                Kya volunteer ne moqa par wazan check aur confirm kiya hai?
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setWeightConfirmed(true)}
                className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
                  weightConfirmed
                    ? "bg-[#16a34a] text-white"
                    : "border border-slate-300 bg-white text-slate-600"
                }`}
              >
                Yes (Confirmed)
              </button>
              <button
                type="button"
                onClick={() => setWeightConfirmed(false)}
                className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
                  !weightConfirmed
                    ? "bg-rose-600 text-white"
                    : "border border-slate-300 bg-white text-slate-600"
                }`}
              >
                No (Pending)
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#15803d] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#14532d]"
          >
            Waste Entry Save Karein
          </button>
        </form>

        {/* Live Estimate Preview Card */}
        <aside className="h-fit space-y-4 rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Is Entry ka Live Andaza
          </h2>
          <p className="text-xs text-slate-500">
            Jo wazan aap darj kar rahe hain, us se system mein kya banega:
          </p>

          {category === "category1" ? (
            <div className="rounded-xl border border-[#bbf7d0] bg-emerald-50/70 p-4">
              <p className="text-xs font-medium text-slate-600">
                Animal Feed (100% Cat 1)
              </p>
              <p className="mt-1 text-2xl font-bold text-[#15803d]">
                {numericKg.toFixed(1)} kg
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Izzat ke usool ke mutabiq yeh khana sirf animal feed banega.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#bbf7d0] bg-emerald-50/60 p-3.5">
                <p className="text-xs text-slate-600">Biogas (Estimate)</p>
                <p className="text-xl font-bold text-[#15803d]">
                  {previewBiogas.toFixed(2)} m³
                </p>
              </div>
              <div className="rounded-xl border border-[#bbf7d0] bg-emerald-50/60 p-3.5">
                <p className="text-xs text-slate-600">
                  Bijli ({bijliShare}% split)
                </p>
                <p className="text-xl font-bold text-[#15803d]">
                  {previewBijli.toFixed(2)} kWh
                </p>
              </div>
              <div className="rounded-xl border border-yellow-300 bg-yellow-50/70 p-3.5">
                <p className="text-xs text-yellow-800">
                  Chulhay ki Gas ({100 - bijliShare}% split)
                </p>
                <p className="text-xl font-bold text-yellow-600">
                  {previewGas.toFixed(2)} m³
                </p>
              </div>
              <div className="rounded-xl border border-[#bbf7d0] bg-emerald-50/60 p-3.5">
                <p className="text-xs text-slate-600">
                  Organic Fertilizer (18% dry)
                </p>
                <p className="text-xl font-bold text-[#15803d]">
                  {previewFertilizer.toFixed(1)} kg
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
