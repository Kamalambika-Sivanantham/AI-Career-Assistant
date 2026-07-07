import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiFileText, FiTarget, FiMessageSquare, FiTrendingUp, FiArrowRight } from "react-icons/fi";
import { PublicNavbar } from "../../components/layout/Navbar/PublicNavbar";
import { Button } from "../../components/ui/Button/Button";
import { Card } from "../../components/ui/Card/Card";

const FEATURES = [
  {
    icon: FiFileText,
    title: "Resume feedback that reads like a hiring manager",
    description:
      "Get line-by-line suggestions on your resume, scored against the roles you're targeting.",
  },
  {
    icon: FiTarget,
    title: "Job matching built on your real skills",
    description:
      "See a fit score for every listing, based on what you've actually done — not keyword stuffing.",
  },
  {
    icon: FiMessageSquare,
    title: "Mock interviews that push back",
    description:
      "Practice behavioral and technical questions with feedback on clarity, structure, and depth.",
  },
  {
    icon: FiTrendingUp,
    title: "One dashboard for the whole search",
    description:
      "Applications, interview scores, and progress trends, tracked in a single view.",
  },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg">
      <PublicNavbar />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-medium mb-6">
            Your job search, sharpened by AI
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-text-primary max-w-3xl mx-auto mb-6">
            Every job search has a weak link.
            <br />
            <span className="text-primary">CareerAI finds yours.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
            One platform to refine your resume, match to the right roles, rehearse your
            interviews, and track it all — built around a career coach that never runs out
            of patience.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" onClick={() => navigate("/signup")} rightIcon={<FiArrowRight size={18} />}>
              Start free
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate("/login")}>
              I already have an account
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.35 }}
            >
              <Card hoverable className="h-full">
                <span className="flex items-center justify-center w-11 h-11 rounded-md bg-primary-subtle text-primary mb-4">
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-base font-semibold text-text-primary mb-2">
                  {title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA band */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="bg-primary rounded-xl px-10 py-14 text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
          <h2 className="relative font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
            Ready to move your search forward?
          </h2>
          <p className="relative text-white/80 mb-8 max-w-md mx-auto">
            Create your account in under a minute. No credit card required.
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="relative bg-white text-primary hover:bg-white/90"
            onClick={() => navigate("/signup")}
          >
            Create your account
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <p className="text-center text-sm text-text-muted">
          © {new Date().getFullYear()} CareerAI. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
