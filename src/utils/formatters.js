// Helper for displaying prices from station data and ticket data in a consistent format. Uses Intl.NumberFormat for proper comma placement.
// Formats a number as Nigerian Naira
// formatPrice(850) → "₦850"
// formatPrice(17340) → "₦17,340"
export function formatPrice(amount) {
  return `₦${Number(amount).toLocaleString("en-NG")}`;
}

// Formats distance from the station data
// formatDistance(2.5) → "2.5km away"
export function formatDistance(km) {
  return `${km}km away`;
}

// Maps queue_status string to a display label and colour token
// Used by StatusBadge and MapPin
export function getQueueConfig(status) {
  switch (status) {
    case "EMPTY":
      return {
        label: "Flowing",
        color: "text-status-available",
        bg: "bg-status-available/10",
        dot: "bg-status-available",
      };
    case "MEDIUM":
      return {
        label: "Medium",
        color: "text-status-warning",
        bg: "bg-status-warning/10",
        dot: "bg-status-warning",
      };
    case "CHAOS":
      return {
        label: "Chaos",
        color: "text-status-chaos",
        bg: "bg-status-chaos/10",
        dot: "bg-status-chaos",
      };
    default:
      return {
        label: "Unknown",
        color: "text-text-secondary",
        bg: "bg-bg-surface-high",
        dot: "bg-text-secondary",
      };
  }
}