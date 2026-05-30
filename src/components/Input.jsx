import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  label,
  id,          
  name,
  type = "text",
  value,
  onChange,
  icon: Icon,
  error,
  placeholder,
  className = "",
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label
        htmlFor={id}
        className="text-xs font-semibold tracking-widest text-accent uppercase"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={18}
            className="absolute left-4 text-text-secondary pointer-events-none"
          />
        )}

        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full h-14 rounded-(--radius-input)
            bg-bg-surface-high text-text-primary placeholder:text-text-secondary
            border border-border text-base
            transition-all duration-200
            focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20
            ${Icon ? "pl-11 pr-4" : "px-4"}
            ${isPassword ? "pr-12" : ""}
            ${error ? "border-status-chaos focus:border-status-chaos focus:ring-status-chaos/20" : ""}
          `}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 text-text-secondary hover:text-text-primary transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <span className="text-xs text-status-chaos">{error}</span>
      )}
    </div>
  );
}