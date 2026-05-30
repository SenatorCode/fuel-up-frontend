// src/screens/TicketScreen.jsx
// Screen 5 — QR Ticket (Reservation Confirmed).
//
// WHAT THIS SCREEN DOES:
//   1. Shows a success animation (Lottie checkmark)
//   2. Displays the QR code the attendant will scan at the pump
//   3. Runs a countdown timer showing how long the ticket is valid
//   4. Keeps screen awake using WakeLock API (prevents dimming while scanning)
//   5. Share ticket button via Web Share API
//
// DATA FLOW:
//   Reads ticket from router state: navigate("/ticket", { state: { ticket } })

import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Share2, ScanLine, Info } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Button from "../components/Button";
import BottomNav from "../components/BottomNav";
import { formatPrice } from "../utils/formatters";

export default function TicketScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const ticket = location.state?.ticket;

  // timeLeft is in seconds — starts at 2 hours (7200 seconds)
  const [timeLeft, setTimeLeft] = useState(() => {
    if (!ticket) return 7200;
    // Calculate seconds remaining from expires_at timestamp
    const expiresAt = new Date(ticket.expires_at).getTime();
    const now = Date.now();
    const diff = Math.floor((expiresAt - now) / 1000);
    // If already expired return 0, otherwise return remaining seconds
    return Math.max(0, diff);
  });

  // Ref to store the interval ID so we can clear it on unmount
  // We use useRef not useState because changing it shouldn't cause a re-render
  const intervalRef = useRef(null);

  // WakeLock ref — stores the lock so we can release it on unmount
  const wakeLockRef = useRef(null);

  // ── COUNTDOWN TIMER ──
  // useEffect runs after render. The empty dependency array [] means
  // it runs ONCE on mount. The return function runs on unmount (cleanup).
  useEffect(() => {
  // Start the interval unconditionally
  intervalRef.current = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(intervalRef.current);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(intervalRef.current);
}, []); //run once on mount only

  // ── WAKELOCK API ──
  // Prevents screen from sleeping while user shows QR code to attendant
  useEffect(() => {
    async function requestWakeLock() {
      try {
        // Request the lock — keeps screen on
        wakeLockRef.current = await navigator.wakeLock.request("screen");
      } catch (err) {
        // WakeLock not supported on this device — fail silently
        // Screen may dim but QR is still scannable
        console.log("WakeLock not supported:", err);
      }
    }

    requestWakeLock();

    // Cleanup: release the lock when user leaves this screen
    return () => {
      if (wakeLockRef.current) {
        wakeLockRef.current.release();
      }
    };
  }, []); // [] = run once on mount only

  // ── TIMER FORMATTING ──
  // Converts raw seconds into HH:MM:SS display string
  function formatTimeLeft(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    // padStart(2, "0") ensures single digits show as "05" not "5"
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // Timer is urgent when under 10 minutes (600 seconds)
  const isUrgent = timeLeft < 600;
  const isExpired = timeLeft === 0;

  // ── SHARE TICKET ──
  async function handleShare() {
    const shareData = {
      title: "FuelUp Ticket",
      text: `My FuelUp reservation: ${ticket.ticket_ref} at ${ticket.station_name}. ${ticket.volume_litres}L of ${ticket.fuel_type}.`,
    };

    try {
      // navigator.share() opens the native share sheet on mobile
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for desktop: copy to clipboard
        await navigator.clipboard.writeText(shareData.text);
        alert("Ticket details copied to clipboard!");
      }
    } catch (err) {
      // User cancelled the share — do nothing
      console.log("Share cancelled:", err);
    }
  }

  // Guard: no ticket data means user navigated here directly
  if (!ticket) {
    navigate("/map");
    return null;
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col">

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4">
        <h1 className="text-lg font-bold text-text-primary">Fuel Ticket</h1>
        <button onClick={handleShare}>
          <Share2 size={20} className="text-text-secondary" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">

        {/* ── SUCCESS HEADER ── */}
        <div className="flex flex-col items-center gap-3 mb-6">
          {/* Checkmark circle — Lottie would go here, using CSS for now */}
          {/* Day 8 polish: replace with Lottie animation */}
          <div className="w-16 h-16 rounded-full border-2 border-status-available flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00E676" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-text-primary">
            Reservation Confirmed!
          </h2>
          <p className="text-sm text-text-secondary text-center">
            Please show this QR code to the pump attendant at the station.
          </p>
        </div>

        {/* ── COUNTDOWN TIMER ── */}
        <div className="bg-bg-surface rounded-2xl px-4 py-3 mb-5">
          {/* Top row — label + time */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A0A0A0" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span className="text-xs text-text-secondary uppercase tracking-wider">
                Valid For
              </span>
            </div>

            {/* Time display — red when under 10 mins */}
            <span
              className={`text-xl font-bold tracking-widest ${
                isExpired
                  ? "text-status-chaos"
                  : isUrgent
                  ? "text-status-chaos"
                  : "text-accent"
              }`}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {isExpired ? "EXPIRED" : formatTimeLeft(timeLeft)}
            </span>
          </div>

          {/* Progress bar — depletes as time runs out */}
          {/* We need total duration to calculate width percentage */}
          <div className="h-1.5 bg-bg-surface-high rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                isUrgent ? "bg-status-chaos" : "bg-accent"
              }`}
              style={{
                // Width shrinks from 100% to 0% as timeLeft counts down
                // 7200 = total seconds (2 hours)
                width: `${(timeLeft / 7200) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* ── QR CODE CARD ── */}
        {/* White background is intentional — maximises QR contrast for scanning */}
        <div className="bg-white rounded-3xl p-6 flex flex-col items-center gap-4 mb-5 shadow-xl">
          {!isExpired ? (
            <QRCodeSVG
              value={ticket.ticket_ref}
              size={200}
              bgColor="#FFFFFF"
              fgColor="#0D0D0D"
              level="H"  // H = highest error correction (more dots = more reliable scan)
            />
          ) : (
            // Expired state — show X instead of QR
            <div className="w-50 h-50 flex items-center justify-center bg-gray-100 rounded-xl">
              <p className="text-status-chaos font-bold text-lg">EXPIRED</p>
            </div>
          )}

          {/* Ticket reference */}
          <div className="flex flex-col items-center gap-1">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">
              Ticket ID
            </p>
            <p className="text-base font-bold text-gray-900 tracking-wider">
              {ticket.ticket_ref}
            </p>
          </div>
        </div>

        {/* ── TICKET DETAILS ── */}
        <div className="bg-bg-surface rounded-2xl p-4 mb-5">
          {/* Row 1 — Station + Type */}
          <div className="flex items-start justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-bg-surface-high flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#A0A0A0">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                  Station
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  {ticket.station_name}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                Type
              </p>
              <p className="text-sm font-semibold text-text-primary">
                {ticket.fuel_type}
              </p>
            </div>
          </div>

          {/* Row 2 — Volume + Amount Paid */}
          <div className="flex items-start justify-between pt-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-bg-surface-high flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#A0A0A0">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                  Volume
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  {ticket.volume_litres.toFixed(2)} Liters
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">
                Amount Paid
              </p>
              <p
                className="text-sm font-semibold text-accent"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatPrice(ticket.amount_paid)}
              </p>
            </div>
          </div>
        </div>

        {/* ── ACTION BUTTONS ── */}
        <div className="flex flex-col gap-3">
          <Button fullWidth size="lg">
            <div className="flex items-center gap-2">
              <ScanLine size={18} />
              Scan at Pump
            </div>
          </Button>

          <Button
            fullWidth
            size="lg"
            variant="secondary"
            onClick={handleShare}
          >
            <div className="flex items-center gap-2">
              <Share2 size={18} />
              Share Ticket
            </div>
          </Button>
        </div>

        {/* Brightness reminder */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <Info size={13} className="text-text-secondary" />
          <p className="text-xs text-text-secondary">
            Keep your screen brightness high for easier scanning
          </p>
        </div>

      </div>

      {/* ── BOTTOM NAV ── */}
      <BottomNav />

    </div>
  );
}