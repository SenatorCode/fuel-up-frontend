//
// Props:
//   variant  → "primary" | "secondary" | "destructive" | "ghost"
//   size     → "md" (default) | "sm" | "lg"
//   loading  → true/false — shows spinner, disables interaction
//   fullWidth → true/false
//   children, onClick, disabled, type — standard button props

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}) {
  // Base styles applied to every button regardless of variant
  const base =
    "inline-flex items-center justify-center font-semibold rounded-[var(--radius-pill)] transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";

  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-base",
  };

  const variants = {
    primary: "bg-accent text-white shadow-lg shadow-accent/25",
    secondary: "bg-transparent border border-accent text-accent",
    destructive: "bg-status-chaos text-white",
    ghost: "bg-bg-surface-high text-text-primary",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${base}
        ${sizes[size]}
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading ? (
        // Simple CSS spinner
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
}