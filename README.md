# RizqLoop — Turn Waste into Wealth

**RizqLoop** is a dignity-first circular food-waste-to-energy web application built for **CodeStorm Hack Day Karachi**, covering **Khidmat (Food & Welfare)** and **Bijli Buddy (Power at Home)**.

> *"Leftover food will never go onto a poor person's plate — it enters our system and returns with dignity as electricity, cooking gas, and organic fertilizer."*

---

## The Problem
Every day in Karachi, tonnes of surplus and spoiled food from hotels, restaurants, wedding halls, and markets end up in open landfills — producing harmful methane emissions while nearby neighborhoods struggle with severe electricity load-shedding, low gas pressure, and high utility bills. Meanwhile, distributing leftover food directly to people compromises human dignity.

## The Solution: Two-Stream System
RizqLoop routes collected food waste into two safe, dignified streams:

1. **Animal Feed** *(food still fit to eat)*
   - 100% sanitized and converted into nutritious livestock and poultry feed for Karachi farms (Landhi Cattle Colony, Gadap Town, Bin Qasim).
   - **Never** distributed for human consumption.

2. **Biogas & Fertilizer** *(food not fit to eat)*
   - Processed in sealed anaerobic digesters (oxygen-free bacterial breakdown) to produce **Biogas** and **Organic Fertilizer**.
   - **Biogas Split**: Default `50%` Electricity (generator) / `50%` Cooking Gas — adjustable live via slider or **Auto-Adjust by Shortage** for high load-shedding areas like Korangi and Lyari.
   - **Organic Fertilizer**: Dry compost recovered from digester residue for Malir farms and Clifton/DHA nurseries.

---

## Features & Pages
- **Dashboard (`/`)**: Hero overview with Waste Overcome circular progress ring, KPI cards, Biogas Distribution slider with Auto-Adjust button, and Monthly Waste Overcome trend chart.
- **Give Waste (`/add`)**: Log new waste entries (source name, type, Karachi area, kg, date/time, food age safety check, stream selection, volunteer confirmation) with Live Impact Preview and recent entries.
- **Animal Feed (`/animal-feed`)**: Total kg produced, farm-wise allocation table, and distribution chart.
- **Electricity (`/electricity`)**: Total kWh generated, area-wise power allocation, load-shedding priority toggle, and chart.
- **Cooking Gas (`/cooking-gas`)**: Total m³ generated, community kitchen & household allocation table, and chart.
- **Fertilizer (`/fertilizer`)**: Total kg dry compost recovered, farm/nursery allocation table, and chart.
- **Where My Waste Went (`/where-my-waste-went`)**: Interactive 4-step animated flow tracing any source's waste from collection to final community destination.
- **Impact (`/impact`)**: Monthly waste diversion, CO₂ prevented estimate, area-wise electricity & gas usage charts, and Jan–Jun impact breakdown table.
- **Sources & Leaderboard (`/sources`)**: Top contributor certificate card, interactive ranked leaderboard with expandable source profiles, search, and type/area filters.
- **Bijli Buddy (`/bijli-buddy`)**: Karachi area load-shedding schedules & reminders, grid support priority card, interactive Home Appliances Monthly Bill Estimator (kWh & PKR), and top money-saving tips.

---

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations & Icons**: Framer Motion, Lucide React
- **Charts**: Recharts
- **Persistence**: Browser `localStorage` (no external database or login required)

---

## How to Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Demo Data & Scientific Estimate Note
- On first load, realistic Karachi pilot demo data (hotels, restaurants, wedding halls, markets, hostels, and households) is pre-loaded into `localStorage`. You can restore defaults anytime using the **Reset Demo Data** button on the Dashboard.
- All energy, compost, and emissions figures are **estimates** based on standard conversion rates:
  - `1 tonne (1,000 kg)` Biogas & Fertilizer waste = `100 m³` biogas
  - `1 m³` biogas = `1.8 kWh` electricity
  - Dry organic fertilizer = `18%` of Biogas & Fertilizer input weight
  - Avoided landfill emissions = `~1.9 kg CO₂e` per kg of food waste diverted



