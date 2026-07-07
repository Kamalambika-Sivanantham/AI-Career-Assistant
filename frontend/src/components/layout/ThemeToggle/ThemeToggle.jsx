import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";
import { useTheme } from "../../../hooks/useTheme";

const OPTIONS = [
  { value: "light", icon: FiSun, label: "Light theme" },
  { value: "dark", icon: FiMoon, label: "Dark theme" },
  { value: "system", icon: FiMonitor, label: "System theme" },
];

export function ThemeToggle() {
  const { preference, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="inline-flex items-center gap-0.5 p-1 rounded-full bg-surface-alt border border-border"
    >
      {OPTIONS.map(({ value, icon: Icon, label }) => {
        const isActive = preference === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={isActive}
            className={`
              relative flex items-center justify-center w-8 h-8 rounded-full
              transition-all duration-150 ease-out
              ${
                isActive
                  ? "bg-surface text-primary shadow-sm"
                  : "text-text-muted hover:text-text-primary"
              }
            `}
          >
            <Icon size={15} />
          </button>
        );
      })}
    </div>
  );
}
