import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PROJECTS } from "../data";

const accentMap = {
  green: {
    text: "var(--green)",
    bg: "rgba(0,255,157,0.06)",
    border: "rgba(0,255,157,0.2)",
  },
  cyan: {
    text: "var(--cyan)",
    bg: "rgba(0,229,255,0.06)",
    border: "rgba(0,229,255,0.2)",
  },
  amber: {
    text: "var(--amber)",
    bg: "rgba(255,179,71,0.06)",
    border: "rgba(255,179,71,0.2)",
  },
};

function ProjectCard({ project, index }) {
  const acc = accentMap[project.accent] || accentMap.green;
  const isWip = project.status === "wip";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative"
      style={{
        background: isWip
          ? "linear-gradient(135deg, var(--card) 0%, rgba(255,179,71,0.03) 100%)"
          : "var(--card)",
        border: `1px solid ${isWip ? "rgba(255,179,71,0.15)" : "var(--border)"}`,
        borderRadius: "4px",
        overflow: "hidden",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = acc.border;
        e.currentTarget.style.boxShadow = `0 0 0 1px ${acc.border}, 0 20px 60px ${acc.bg}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isWip
          ? "rgba(255,179,71,0.15)"
          : "var(--border)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: "2px",
          background: `linear-gradient(to right, ${acc.text}, transparent)`,
          opacity: isWip ? 0.5 : 0.8,
        }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                style={{ color: acc.text, fontSize: "1.2rem", lineHeight: 1 }}
              >
                {project.icon}
              </span>
              {isWip ? (
                <span className="badge-wip">IN PROGRESS</span>
              ) : (
                <span className="badge-live">LIVE</span>
              )}
              {project.metric && (
                <span
                  className="font-mono text-xs px-1.5 py-0.5"
                  style={{
                    background: "rgba(0,255,157,0.06)",
                    border: "1px solid rgba(0,255,157,0.15)",
                    color: "var(--green)",
                    borderRadius: "2px",
                  }}
                >
                  {project.metric}
                </span>
              )}
            </div>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              {project.title}
            </h3>
            <div
              className="font-mono text-xs mt-0.5"
              style={{ color: acc.text, opacity: 0.7 }}
            >
              {project.subtitle}
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          className="text-sm mb-5"
          style={{ color: "var(--text-muted)", lineHeight: 1.7 }}
        >
          {project.description}
        </p>

        {/* WIP Progress */}
        {isWip && project.progress && (
          <div className="mb-5 space-y-2">
            <div>
              <div
                className="flex justify-between font-mono text-xs mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                <span>backend</span>
                <span style={{ color: "var(--green)" }}>
                  {project.progress.backend}%
                </span>
              </div>
              <div
                style={{
                  height: "2px",
                  background: "var(--border)",
                  borderRadius: "1px",
                }}
              >
                <div
                  style={{
                    width: `${project.progress.backend}%`,
                    height: "100%",
                    background:
                      "linear-gradient(90deg, var(--green), var(--cyan))",
                    boxShadow: "0 0 6px rgba(0,255,157,0.4)",
                    borderRadius: "1px",
                  }}
                />
              </div>
            </div>
            <div>
              <div
                className="flex justify-between font-mono text-xs mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                <span>ui</span>
                <span style={{ color: "var(--amber)" }}>
                  {project.progress.ui}%
                </span>
              </div>
              <div
                style={{
                  height: "2px",
                  background: "var(--border)",
                  borderRadius: "1px",
                }}
              >
                <div
                  style={{
                    width: `${project.progress.ui}%`,
                    height: "100%",
                    background:
                      "linear-gradient(90deg, var(--amber), var(--red))",
                    boxShadow: "0 0 6px rgba(255,179,71,0.4)",
                    borderRadius: "1px",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              className={`tag${project.tagColors[i] === "amber" ? "-amber" : project.tagColors[i] === "cyan" ? "-cyan" : project.tagColors[i] === "muted" ? "-muted" : ""}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary text-xs"
            style={{ padding: "0.4rem 0.9rem" }}
          >
            <FiGithub size={11} />
            <span>GitHub</span>
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs"
              style={{ padding: "0.4rem 0.9rem" }}
            >
              <FiExternalLink size={11} />
              <span>Demo</span>
            </a>
          ) : (
            <button
              disabled
              className="font-mono text-xs px-3 py-1.5 flex items-center gap-1.5"
              style={{
                background: "rgba(255,179,71,0.05)",
                border: "1px solid rgba(255,179,71,0.15)",
                color: "rgba(255,179,71,0.4)",
                cursor: "not-allowed",
                borderRadius: "2px",
              }}
            >
              <span>Coming Soon</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="section-wrapper py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">// 03 — projects</div>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
              }}
            >
              Build <span style={{ color: "var(--green)" }}>Log</span>
            </h2>
            <span
              className="font-mono text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              <span style={{ color: "var(--green)" }}>3</span> live ·{" "}
              <span style={{ color: "var(--amber)" }}>1</span> in progress
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
