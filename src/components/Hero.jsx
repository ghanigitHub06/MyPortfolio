import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiTwitter,
  FiArrowDown,
} from "react-icons/fi";

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "Java + Spring Boot",
  "React Developer",
  "System Designer",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        80,
      );
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section
      id="hero"
      className="section-wrapper relative min-h-screen flex flex-col justify-center px-6"
      style={{ paddingTop: "80px" }}
    >
      {/* Background orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,157,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/3 left-1/3 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto w-full">
        {/* Terminal prefix line */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <span
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="green-text">ganesh@portfolio</span>
            <span style={{ color: "var(--muted)" }}>:</span>
            <span className="cyan-text">~/workspace</span>
            <span style={{ color: "var(--muted)" }}>$</span>
            <span className="ml-2" style={{ color: "var(--text-primary)" }}>
              cat profile.json
            </span>
          </span>
        </motion.div>

        {/* Main Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Ganesh
            <br />
            <span
              style={{
                color: "var(--green)",
                textShadow: "0 0 40px rgba(0,255,157,0.3)",
              }}
            >
              Kumar
            </span>
            <br />
            Tirunalla
          </h1>
        </motion.div>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-6 mb-8 flex items-center gap-3"
        >
          <span
            className="font-mono text-sm"
            style={{ color: "var(--green)", opacity: 0.5 }}
          >
            {">>"}
          </span>
          <span
            className="font-mono"
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
              color: "var(--amber)",
              textShadow: "0 0 15px rgba(255,179,71,0.3)",
            }}
          >
            {displayed}
            <span className="cursor-blink" />
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            color: "var(--text-muted)",
            maxWidth: "480px",
            lineHeight: 1.7,
          }}
        >
          Building scalable backend systems and modern web apps.
          <br />
          <span style={{ color: "var(--text-primary)", opacity: 0.7 }}>
            Hyderabad, India · Open to Opportunities
          </span>
        </motion.p>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-5 flex items-center gap-2"
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: "var(--green)",
              boxShadow: "0 0 8px var(--green)",
              animation: "green-pulse 2s ease-in-out infinite",
            }}
          />
          <span
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Currently @{" "}
            <span style={{ color: "var(--green)" }}>Zenycon Solutions</span> —
            Backend Intern
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a href="#projects" className="btn-primary">
            <span>./view_projects</span>
          </a>
          <a href="#contact" className="btn-secondary">
            <FiMail size={12} />
            <span>./contact_me</span>
          </a>
          <a
            href="https://github.com/ganeshtirunalla06"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <FiGithub size={12} />
            <span>./github</span>
          </a>
        </motion.div>

        {/* Social row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-12 flex items-center gap-6"
        >
          {[
            {
              icon: FiGithub,
              href: "https://github.com/ganeshtirunalla06",
              label: "GitHub",
            },
            {
              icon: FiLinkedin,
              href: "https://linkedin.com/in/ganesh-kumar-tirunalla-39609024a",
              label: "LinkedIn",
            },
            {
              icon: FiTwitter,
              href: "https://x.com/TechJobsDailyIN",
              label: "X",
            },
            {
              icon: FiMail,
              href: "mailto:ganeshtirunalla06@gmail.com",
              label: "Email",
            },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              title={label}
              className="flex items-center gap-1.5 transition-colors duration-200 group"
              style={{ color: "var(--muted)" }}
            >
              <Icon
                size={16}
                className="group-hover:text-green-400 transition-colors"
                style={{ transition: "color 0.2s ease" }}
              />
              <span
                className="font-mono text-xs hidden sm:inline group-hover:opacity-100 opacity-0 transition-opacity"
                style={{ color: "var(--green)" }}
              >
                {label}
              </span>
            </a>
          ))}

          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, var(--border), transparent)",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <FiArrowDown size={14} style={{ color: "var(--green)" }} />
        </motion.div>
      </motion.div>

      {/* Decorative right panel */}
      <div
        className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-1"
        style={{
          color: "var(--border)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.55rem",
        }}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} style={{ opacity: Math.random() * 0.4 + 0.1 }}>
            {Math.random().toString(2).slice(2, 10)}
          </div>
        ))}
      </div>
    </section>
  );
}
