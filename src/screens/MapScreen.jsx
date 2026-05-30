// src/screens/MapScreen.jsx
// Screen 2 — Main map dashboard.
//
// STRUCTURE (bottom to top in z-index):
//   1. MockMap          — fills entire screen, the background
//   2. Top UI layer     — logo, search bar, filter pills (floats over map)
//   3. Market stats bar — Lagos average price bar above bottom nav
//   4. BottomNav        — fixed at bottom
//   5. BottomSheet      — slides up over everything when a pin is tapped
//
// STATE:
//   selectedStation (Zustand) — null = sheet closed, object = sheet open
//   activeFilter              — which filter pill is selected
//   searchQuery               — controlled search input value

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, Locate } from "lucide-react";
import MockMap from "../components/MockMap";
import BottomNav from "../components/BottomNav";
import BottomSheet from "../components/BottomSheet";
import FilterPill from "../components/FilterPill";
import StationSheet from "../components/StationSheet";
import useAppStore from "../store/useAppStore";
import { mockMarketStats } from "../mock/stations";

const FILTERS = [
  { id: "pms",    label: "PMS Available" },
  { id: "diesel", label: "Diesel" },
  { id: "5km",    label: "<5km" },
  { id: "open",   label: "Open Now" },
];

export default function MapScreen() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("pms");

  // Read and control selected station from global Zustand store
  const selectedStation = useAppStore((s) => s.selectedStation);
  const setSelectedStation = useAppStore((s) => s.setSelectedStation);
  const clearSelectedStation = useAppStore((s) => s.clearSelectedStation);

  return (
    <div className="fixed inset-0 bg-bg-base">

      {/* ── LAYER 1: MAP (fills entire screen) ── */}
      <div className="absolute inset-0">
        <MockMap onPinClick={(station) => setSelectedStation(station)} />
      </div>

      {/* ── LAYER 2: TOP FLOATING UI ── */}
      {/* pointer-events-none on the wrapper div means touches pass through
          to the map. We then re-enable pointer-events on each interactive
          child individually so they still respond to taps */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">

        {/* Top bar — logo + notification + settings icons */}
        <div className="flex items-center justify-between px-4 pt-12 pb-3 pointer-events-auto">

          {/* FuelUp logo mark — small version for the map header */}
          <div className="w-9 h-9 rounded-xl bg-bg-surface border border-border flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z"
                fill="#0066FF"
              />
            </svg>
          </div>

          {/* Right side icons */}
          <div className="flex items-center gap-3">
            {/* Bell notification icon */}
            <button className="w-9 h-9 rounded-full bg-bg-surface/80 border border-border flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A0A0A0" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            {/* Settings cog icon */}
            <button className="w-9 h-9 rounded-full bg-bg-surface/80 border border-border flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A0A0A0" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-4 pb-3 pointer-events-auto">
          <div className="flex items-center gap-3 bg-bg-surface/95 backdrop-blur-sm border border-border rounded-2xl px-4 h-12 shadow-lg">
            <Search size={16} className="text-text-secondary shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fuel stations in Lagos..."
              className="flex-1 bg-transparent text-text-primary placeholder:text-text-secondary text-sm focus:outline-none"
            />
          </div>
        </div>

        {/* Filter pills — horizontal scroll row */}
        <div className="pb-3 pointer-events-auto">
          <div className="flex items-center gap-2 px-4 overflow-x-auto scrollbar-hide">
            {/* Filter icon button on the left */}
            <button className="shrink-0 w-9 h-9 rounded-full bg-bg-surface/95 border border-border flex items-center justify-center">
              <SlidersHorizontal size={16} className="text-text-secondary" />
            </button>

            {FILTERS.map((filter) => (
              <FilterPill
                key={filter.id}
                label={filter.label}
                isActive={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── LAYER 3: LOCATE ME BUTTON (bottom right, floating) ── */}
      <button
        className="
          absolute right-4 z-10
          w-12 h-12 rounded-full
          bg-bg-surface border border-border
          flex items-center justify-center shadow-lg
        "
        style={{ bottom: "calc(4rem + env(safe-area-inset-bottom) + 88px)" }}
      >
        <Locate size={20} className="text-accent" />
      </button>

      {/* ── LAYER 4: MARKET STATS BAR (just above bottom nav) ── */}
      <div
        className="absolute left-0 right-0 z-10 mx-4"
        style={{ bottom: "calc(4rem + env(safe-area-inset-bottom) + 8px)" }}
      >
        <div className="bg-bg-surface/95 backdrop-blur-sm border border-border rounded-2xl px-4 py-3 flex items-center justify-between">

          {/* Left — icon + label + price */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#0066FF">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                Lagos Average PMS
              </p>
              <p className="text-base font-bold text-text-primary">
                ₦{mockMarketStats.lagos_average_pms.toFixed(2)}
                <span className="text-xs font-normal text-text-secondary ml-1">
                  /Litre
                </span>
              </p>
            </div>
          </div>

          {/* Right — trend percentage + view trend link */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-status-available">
              ↑ {mockMarketStats.price_trend_percent}%
            </span>
            <button className="text-xs text-accent font-medium">
              View Trend
            </button>
          </div>

        </div>
      </div>

      {/* ── LAYER 5: BOTTOM NAV ── */}
      {/* No props needed — BottomNav reads current URL via useLocation internally */}
      <BottomNav />

      {/* ── LAYER 6: BOTTOM SHEET (station details) ── */}
      {/* isOpen is true whenever a station is selected in Zustand.
          onClose clears the selection which sets isOpen back to false. */}
      <BottomSheet
        isOpen={selectedStation !== null}
        onClose={clearSelectedStation}
      >
        {/* Only render StationSheet content when a station is actually selected.
            The && guard prevents errors from trying to read null.station.name */}
        {selectedStation && (
          <StationSheet
            station={selectedStation}
            onReserve={() => {
              // Clear the sheet first, then navigate to checkout
              // Pass the station object via router state so CheckoutScreen can read it
              clearSelectedStation();
              navigate("/checkout", { state: { station: selectedStation } });
            }}
          />
        )}
      </BottomSheet>

    </div>
  );
}