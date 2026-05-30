// Global state for the entire app using Zustand.

import { create } from "zustand";

const useAppStore = create((set) => ({
  // --- AUTH ---
  user: null,             // { id, name, email, fuel_points } — set after login
  authToken: null,        // JWT string — attached to every API request
  setUser: (user) => set({ user }),
  setAuthToken: (token) => set({ authToken: token }),
  logout: () => set({ user: null, authToken: null }),

  // --- STATIONS (map data) ---
  stations: [],           // Array of station objects from API / mock data
  setStations: (stations) => set({ stations }),

  // When user taps a map pin, we store that station here.
  // BottomSheet opens when this is not null.
  // BottomSheet closes by calling clearSelectedStation().
  selectedStation: null,
  setSelectedStation: (station) => set({ selectedStation: station }),
  clearSelectedStation: () => set({ selectedStation: null }),

  // --- MAP STATS (bottom bar on map screen) ---
  marketStats: null,      // { lagos_average_pms, price_trend_percent, trend_direction }
  setMarketStats: (stats) => set({ marketStats: stats }),
}));

export default useAppStore;