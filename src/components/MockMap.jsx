// src/components/MockMap.jsx
// Temporary map placeholder until Mapbox/Google Maps is set up.
// Replace this entire component with the real map later.
// Everything built on top of this (pins, search, pills) stays the same.

import { mockStations } from "../mock/stations";

export default function MockMap({ onPinClick }) {
  return (
    <div className="relative w-full h-full bg-[#0d1117] overflow-hidden">

      {/* Fake road lines — purely visual */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <line x1="0" y1="40%" x2="100%" y2="45%" stroke="#2a2a2a" strokeWidth="8" />
        <line x1="0" y1="60%" x2="100%" y2="58%" stroke="#2a2a2a" strokeWidth="5" />
        <line x1="30%" y1="0" x2="35%" y2="100%" stroke="#2a2a2a" strokeWidth="6" />
        <line x1="65%" y1="0" x2="60%" y2="100%" stroke="#2a2a2a" strokeWidth="4" />
        <line x1="0" y1="25%" x2="100%" y2="30%" stroke="#222" strokeWidth="3" />
        <line x1="50%" y1="0" x2="45%" y2="100%" stroke="#222" strokeWidth="3" />
      </svg>

      {/* Station price pins — positioned roughly across the screen */}
      {mockStations.map((station, index) => {
        // Spread pins visually across the screen
        // These are fake positions — real lat/lng used when real map is wired
        const positions = [
          { top: "20%", left: "30%" },
          { top: "35%", left: "65%" },
          { top: "50%", left: "20%" },
          { top: "55%", left: "55%" },
          { top: "30%", left: "45%" },
          { top: "65%", left: "40%" },
        ];

        const pos = positions[index] || { top: "50%", left: "50%" };

        return (
          <button
            key={station.id}
            onClick={() => onPinClick(station)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ top: pos.top, left: pos.left }}
          >
            <PricePin
              price={station.pms_price}
              status={station.queue_status}
            />
          </button>
        );
      })}
    </div>
  );
}

// The price label pin shown on the map
function PricePin({ price, status }) {
  const dotColors = {
    EMPTY: "bg-status-available",
    MEDIUM: "bg-status-warning",
    CHAOS: "bg-status-chaos",
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1.5 bg-bg-surface px-3 py-1.5 rounded-full border border-border shadow-lg">
        {/* Status dot */}
        <span className={`w-2 h-2 rounded-full ${dotColors[status]} ${status === "EMPTY" ? "animate-pulse" : ""}`} />
        {/* Price label */}
        <span className="text-xs font-bold text-text-primary">
          ₦{price}
        </span>
      </div>
      {/* Pin pointer triangle */}
      <div
        className="w-0 h-0"
        style={{
          borderLeft: "5px solid transparent",
          borderRight: "5px solid transparent",
          borderTop: "6px solid #2E2E2E",
        }}
      />
    </div>
  );
}