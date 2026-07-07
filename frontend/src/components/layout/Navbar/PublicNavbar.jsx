import { Link, useNavigate } from "react-router-dom";
import { FiTarget } from "react-icons/fi";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { Button } from "../../ui/Button/Button";

export function PublicNavbar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg text-text-primary">
          <span className="flex items-center justify-center w-8 h-8 rounded-md bg-primary text-white">
            <FiTarget size={16} />
          </span>
          Career<span className="text-primary">AI</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
            Log in
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate("/signup")}>
            Get started
          </Button>
        </div>
      </div>
    </header>
  );
}
