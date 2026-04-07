import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiGithub, FiStar, FiGitCommit, FiCode } from "react-icons/fi";

export default function GitHubStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="section-wrapper py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="section-label mb-3">// 06 — github</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            GitHub <span style={{ color: "var(--green)" }}>Activity</span>
          </h2>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: FiGithub,
              label: "Repositories",
              value: "10+",
              color: "green",
            },
            {
              icon: FiGitCommit,
              label: "Commits",
              value: "200+",
              color: "cyan",
            },
            { icon: FiStar, label: "Stars", value: "10+", color: "amber" },
            { icon: FiCode, label: "Languages", value: "6+", color: "green" },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card-hover"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "1.25rem",
                textAlign: "center",
              }}
            >
              <Icon
                size={18}
                style={{ color: `var(--${color})`, margin: "0 auto 0.5rem" }}
              />
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  color: `var(--${color})`,
                }}
              >
                {value}
              </div>
              <div
                className="font-mono text-xs mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <div
            className="mb-4 font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <span style={{ color: "var(--green)" }}>ganeshtirunalla06</span> —
            contribution graph
          </div>
          <img
            src="https://ghchart.rshah.org/00ff9d/ganeshtirunalla06"
            alt="GitHub Contribution Chart"
            style={{
              width: "100%",
              maxWidth: "600px",
              filter: "hue-rotate(0deg)",
              opacity: 0.85,
            }}
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <div className="mt-4">
            <a
              href="https://github.com/ganeshtirunalla06"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex" }}
            >
              <FiGithub size={12} />
              <span>View Profile</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
