import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiTarget } from "react-icons/fi";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex bg-bg">
      {/* Left brand panel - hidden on mobile */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        </div>

        <Link to="/" className="relative flex items-center gap-2 font-display font-semibold text-xl">
          <span className="flex items-center justify-center w-9 h-9 rounded-md bg-white/15">
            <FiTarget size={18} />
          </span>
          Career<span className="opacity-90">AI</span>
        </Link>

        <div className="relative">
          <h2 className="font-display text-3xl font-semibold leading-tight mb-4">
            Land your next role with an AI career partner in your corner.
          </h2>
          <p className="text-white/80 text-base leading-relaxed max-w-md">
            Build stronger resumes, track applications, and rehearse interviews — all
            guided by AI tuned to your goals.
          </p>
        </div>

        <p className="relative text-sm text-white/60">© {new Date().getFullYear()} CareerAI. All rights reserved.</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between lg:justify-end items-center p-6">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 font-display font-semibold text-text-primary"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-md bg-primary text-white">
              <FiTarget size={16} />
            </span>
            CareerAI
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-sm"
          >
            <div className="mb-8">
              <h1 className="font-display text-2xl font-semibold text-text-primary mb-2">{title}</h1>
              {subtitle && <p className="text-sm text-text-secondary">{subtitle}</p>}
            </div>

            {children}

            {footer && <div className="mt-6 text-center text-sm text-text-secondary">{footer}</div>}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
