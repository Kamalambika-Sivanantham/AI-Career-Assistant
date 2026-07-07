import { forwardRef } from "react";
import { Spinner } from "../Spinner/Spinner";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-md active:scale-[0.98]",
  secondary:
    "bg-surface-alt text-text-primary border border-border hover:bg-border/60 active:scale-[0.98]",
  outline:
    "bg-transparent border border-primary text-primary hover:bg-primary-subtle active:scale-[0.98]",
  ghost: "bg-transparent text-text-secondary hover:bg-surface-alt active:scale-[0.98]",
  danger: "bg-danger text-white hover:brightness-95 shadow-sm active:scale-[0.98]",
  link: "bg-transparent text-primary hover:text-primary-hover underline-offset-4 hover:underline p-0 h-auto",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

export const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    isLoading = false,
    disabled = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    type = "button",
    className = "",
    ...rest
  },
  ref
) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center rounded-md font-medium
        transition-all duration-150 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${fullWidth ? "w-full" : ""}
        ${VARIANT_CLASSES[variant]}
        ${SIZE_CLASSES[size]}
        ${className}
      `}
      {...rest}
    >
      {isLoading ? (
        <Spinner size={16} />
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
});
