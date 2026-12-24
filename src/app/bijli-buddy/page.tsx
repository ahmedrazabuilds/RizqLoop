"use client";

import { Lightbulb } from "lucide-react";
import { PageTransition } from "@/components/MotionPrimitives";

export default function BijliBuddyPage() {
  return (
    <PageTransition routeKey="bijli-buddy">
      <div className="rounded-3xl border border-[#bbf7d0] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-[#15803d]">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Bijli Buddy</h1>
            <p className="text-sm text-slate-600">
              Power at Home — Karachi Load-Shedding Schedule &amp; Monthly Bill
              Estimator
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          This module will be built in Step 9 (area load-shedding schedule,
          appliance hours monthly bill estimator, and top money-saving tips).
        </p>
      </div>
    </PageTransition>
  );
}
