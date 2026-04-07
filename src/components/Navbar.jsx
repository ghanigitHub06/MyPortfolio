import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? "rgba(10,14,12,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid #1a2b1f" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="green-text font-mono text-sm font-bold">
            ~/<span className="text-white">ganesh</span>
          </span>
          <span className="cursor-blink" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative px-3 py-1.5 font-mono text-xs tracking-widest uppercase transition-colors duration-200"
              style={{
                color:
                  active === link.href.replace("#", "")
                    ? "var(--green)"
                    : "var(--text-muted)",
              }}
            >
              {active === link.href.replace("#", "") && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0"
                  style={{
                    background: "rgba(0,255,157,0.06)",
                    border: "1px solid rgba(0,255,157,0.2)",
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="hidden md:block btn-primary">
          <span>./connect</span>
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden font-mono text-xs"
          style={{ color: "var(--green)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "[close]" : "[menu]"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(10,14,12,0.98)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-6 py-3 font-mono text-xs tracking-widest uppercase"
                style={{
                  color: "var(--text-muted)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span className="green-text mr-2">$</span>
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
