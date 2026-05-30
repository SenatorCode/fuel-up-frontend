// src/screens/CheckoutScreen.jsx
// Screen 4 — Reserve & Pay.
//
// WHAT THIS SCREEN DOES:
//   1. Shows the selected station summary at the top
//   2. Lets user pick how many litres they want (stepper + quick-select pills)
//   3. Calculates total live as they change quantity (useMemo)
//   4. Stubbed payment button — simulates Interswitch for now
//   5. On payment success → navigates to /ticket with ticket data
//
// DATA FLOW:
//   Reads station from router state: navigate("/checkout", { state: { station } })
//   Passes ticket to next screen:    navigate("/ticket",   { state: { ticket } })

import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronLeft, Shield, Minus, Plus, Info } from "lucide-react";
import Button from "../components/Button";
import BottomNav from "../components/BottomNav";
import { formatPrice } from "../utils/formatters";

// Quick-select litre options shown as pills below the stepper
const QUICK_SELECT = [10, 20, 40];

// Service fee percentage — 2% of fuel cost
const SERVICE_FEE_RATE = 0.02;

export default function CheckoutScreen() {
  const navigate = useNavigate();

  // Read the station that was passed from MapScreen via router state
  // If user somehow lands here without a station, send them back to map
  const location = useLocation();
  const station = location.state?.station;

  const [litres, setLitres] = useState(20);
  const [loading, setLoading] = useState(false);

  // useMemo recalculates ONLY when litres or station.pms_price changes
  // This is more efficient than recalculating on every render
  const orderSummary = useMemo(() => {
    const fuelCost = litres * station?.pms_price || 0;
    const serviceFee = Math.round(fuelCost * SERVICE_FEE_RATE);
    const total = fuelCost + serviceFee;
    return { fuelCost, serviceFee, total };
  }, [litres, station?.pms_price]);

  // Stepper handlers — min 1 litre, max 100 litres
  function increment() {
    setLitres((prev) => Math.min(prev + 1, 100));
  }
  function decrement() {
    setLitres((prev) => Math.max(prev - 1, 1));
  }

  async function handlePayment() {
    setLoading(true);

    // STUB: simulates Interswitch payment processing
    // Day 7: replace this block with real Interswitch SDK call
    // Flow will be: POST /api/payments/initiate → get hash → SDK.pay() → verify
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setLoading(false);

    // Build the ticket object that QR screen will display
    // Day 7: this comes from the backend response after payment verification
    const ticket = {
      ticket_ref: "FUEL-2024-LG-4892",
      station_name: station.name,
      station_address: station.address,
      fuel_type: "PMS (Petrol)",
      volume_litres: litres,
      amount_paid: orderSummary.total,
      // 2 hours from now — ticket validity window
      expires_at: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    };

    // Navigate to ticket screen, passing the ticket data
    navigate("/ticket", { state: { ticket } });
  }

  // Guard: if no station data, redirect back to map
  if (!station) {
    navigate("/map");
    return null;
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col">

      {/* ── HEADER ── */}
      
      <div className="flex items-center justify-between px-4 pt-12 pb-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center"
        >
          <ChevronLeft size={24} className="text-text-primary" />
        </button>

        <h1 className="text-lg font-bold text-text-primary">Reserve Fuel</h1>

        {/* Secure checkout badge — top right */}
        <div className="flex items-center gap-1">
          <Shield size={14} className="text-accent" />
          <span className="text-xs text-accent font-medium">Secure</span>
        </div>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">

        {/* ── STATION SUMMARY CHIP ── */}
        <div className="flex items-center gap-3 bg-bg-surface rounded-2xl p-4 mb-6">
          {/* Fuel pump icon */}
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0066FF">
              <path d="M20 3H8C6.9 3 6 3.9 6 5v9H4v2h2v2c0 1.1.9 2 2 2h1v2h2v-2h6v2h2v-2h1c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H8V5h12v12zm-6-9h-2V6h-2v2H8v2h2v2h2v-2h2V8zm4 4h-2v2h2v-2z"/>
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-text-primary truncate">
              {station.name}
            </p>
            <p className="text-xs text-text-secondary truncate">
              {station.address} • {formatPrice(station.pms_price)}/Litre
            </p>
          </div>
        </div>

        {/* ── QUANTITY SECTION ── */}
        <p className="text-xs font-semibold text-text-secondary uppercase tracking-widest mb-4 text-center">
          Enter Quantity (Litres)
        </p>

        {/* Stepper — minus, number, plus */}
        <div className="flex items-center justify-center gap-6 mb-4">
          {/* Minus button */}
          <button
            onClick={decrement}
            disabled={litres <= 1}
            className="w-12 h-12 rounded-full bg-bg-surface-high border border-border flex items-center justify-center disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Minus size={20} className="text-text-primary" />
          </button>

          {/* Litre number display */}
          <div className="flex flex-col items-center">
            <span
              className="text-6xl font-bold text-text-primary leading-none"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {litres}
            </span>
            <span className="text-xs font-semibold text-accent tracking-widest mt-1">
              LITRES
            </span>
          </div>

          {/* Plus button */}
          <button
            onClick={increment}
            disabled={litres >= 100}
            className="w-12 h-12 rounded-full bg-accent flex items-center justify-center disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Plus size={20} className="text-white" />
          </button>
        </div>

        {/* Quick-select pills */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {QUICK_SELECT.map((amount) => (
            <button
              key={amount}
              onClick={() => setLitres(amount)}
              className={`
                h-9 px-5 rounded-full text-sm font-medium border transition-all duration-200
                ${litres === amount
                  ? "bg-accent text-white border-accent"
                  : "bg-transparent text-text-secondary border-border"
                }
              `}
            >
              {amount}L
            </button>
          ))}
          {/* Full Tank pill — sets to max */}
          <button
            onClick={() => setLitres(60)}
            className={`
              h-9 px-5 rounded-full text-sm font-medium border transition-all duration-200
              ${litres === 60
                ? "bg-accent text-white border-accent"
                : "bg-transparent text-text-secondary border-border"
              }
            `}
          >
            Full Tank
          </button>
        </div>

        {/* ── ORDER SUMMARY CARD ── */}
        {/* Receipt-style layout: label left, value right */}
        <div className="bg-bg-surface rounded-2xl p-4 mb-6">

          {/* Fuel cost row */}
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">
              Fuel Cost ({litres}L × {formatPrice(station.pms_price)})
            </span>
            <span
              className="text-sm font-medium text-text-primary"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatPrice(orderSummary.fuelCost)}
            </span>
          </div>

          {/* Service fee row */}
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">Service Fee</span>
            <span
              className="text-sm font-medium text-text-primary"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatPrice(orderSummary.serviceFee)}
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-border my-2" />

          {/* Total row */}
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                Total Amount
              </p>
            </div>
            <div className="text-right">
              <p
                className="text-2xl font-bold text-text-primary"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatPrice(orderSummary.total)}
              </p>
              <p className="text-[10px] text-text-secondary">Includes VAT</p>
            </div>
          </div>
        </div>

        {/* ── PAYMENT BUTTON ── */}
        <Button
          fullWidth
          size="lg"
          loading={loading}
          onClick={handlePayment}
        >
          {!loading && (
            <div className="flex items-center gap-2">
              <Shield size={16} />
              Pay {formatPrice(orderSummary.total)} securely
            </div>
          )}
        </Button>

        {/* Interswitch + card logos */}
        <div className="flex flex-col items-center gap-2 mt-4">
          <p className="text-[10px] text-text-secondary uppercase tracking-widest">
            Processed via Interswitch
          </p>
          <div className="flex items-center gap-3">
            {/* Card network placeholders */}
            <div className="bg-bg-surface-high border border-border rounded px-2 py-1">
              <span className="text-xs font-bold text-text-primary">VERVE</span>
            </div>
            <div className="bg-bg-surface-high border border-border rounded px-2 py-1">
              <span className="text-xs font-bold text-blue-400">VISA</span>
            </div>
            <div className="flex items-center gap-1 text-text-secondary">
              <Shield size={12} />
              <span className="text-[10px]">PCI-DSS</span>
            </div>
          </div>
        </div>

        {/* Disclaimer note */}
        <div className="flex items-start gap-2 mt-6 px-2">
          <Info size={14} className="text-text-secondary shrink-0 mt-0.5" />
          <p className="text-xs text-text-secondary leading-relaxed">
            Your reservation is valid for 1 hour at the selected station.
            If the transaction isn't completed, the full amount (minus service fee)
            will be refunded to your wallet.
          </p>
        </div>

      </div>

      {/* ── BOTTOM NAV ── */}
      <BottomNav />

    </div>
  );
}