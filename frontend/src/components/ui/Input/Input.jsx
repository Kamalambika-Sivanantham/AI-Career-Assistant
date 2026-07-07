import { forwardRef, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export const Input = forwardRef(function Input(
  { label, error, helperText, icon, type = "text", id, className = "", ...rest },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;
  const inputId = id || rest.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          className={`
            w-full h-11 rounded-md bg-surface border text-text-primary text-sm
            placeholder:text-text-muted transition-all duration-150 ease-out
            focus:outline-none focus:ring-4
            ${icon ? "pl-11" : "pl-3.5"}
            ${isPassword ? "pr-11" : "pr-3.5"}
            ${
              error
                ? "border-danger focus:ring-danger/10 focus:border-danger"
                : "border-border focus:ring-primary/10 focus:border-primary"
            }
            ${className}
          `}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={-1}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-danger">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-text-muted">{helperText}</p>
      ) : null}
    </div>
  );
});
