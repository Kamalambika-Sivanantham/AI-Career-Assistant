export function Card({ children, hoverable = false, className = "", ...rest }) {
  return (
    <div
      className={`
        bg-surface border border-border rounded-lg p-6 shadow-sm
        transition-all duration-150 ease-out
        ${hoverable ? "hover:-translate-y-0.5 hover:shadow-md cursor-pointer" : ""}
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
}
