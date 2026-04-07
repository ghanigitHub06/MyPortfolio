import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE } from "../data";

const accentMap = {
  green: "var(--green)",
  cyan: "var(--cyan)",
  amber: "var(--amber)",
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-wrapper py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">// 05 — experience</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Work <span style={{ color: "var(--amber)" }}>Timeline</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "16px",
              top: "8px",
              bottom: "8px",
              width: "1px",
              background:
                "linear-gradient(to bottom, transparent, var(--green) 20%, var(--cyan) 60%, transparent)",
            }}
          />

          <div className="space-y-8 pl-12">
            {EXPERIENCE.map((exp, i) => {
              const accentColor = accentMap[exp.accent];
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: i * 0.15,
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                  className="relative group"
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-44px",
                      top: "20px",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: accentColor,
                      border: "2px solid var(--bg)",
                      boxShadow: `0 0 10px ${accentColor}88`,
                    }}
                  />

                  <div
                    className="card-hover"
                    style={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "4px",
                      padding: "1.5rem",
                    }}
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3
                            style={{
                              fontFamily: "'Syne', sans-serif",
                              fontWeight: 700,
                              fontSize: "1.05rem",
                              color: "var(--text-primary)",
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span
                              className="font-mono text-xs px-1.5 py-0.5 flex items-center gap-1"
                              style={{
                                background: "rgba(0,255,157,0.08)",
                                border: "1px solid rgba(0,255,157,0.2)",
                                color: "var(--green)",
                                borderRadius: "2px",
                              }}
                            >
                              <span
                                style={{
                                  width: "5px",
                                  height: "5px",
                                  borderRadius: "50%",
                                  background: "var(--green)",
                                  animation:
                                    "green-pulse 2s ease-in-out infinite",
                                  display: "inline-block",
                                }}
                              />
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <div
                          className="font-mono text-sm"
                          style={{ color: accentColor }}
                        >
                          {exp.company}
                        </div>
                        <div
                          className="font-mono text-xs mt-0.5"
                          style={{ color: "var(--muted)" }}
                        >
                          {exp.type}
                        </div>
                      </div>
                      <div
                        className="font-mono text-xs flex-shrink-0"
                        style={{
                          color: "var(--text-muted)",
                          background: "rgba(0,0,0,0.2)",
                          border: "1px solid var(--border)",
                          padding: "0.25rem 0.75rem",
                          borderRadius: "2px",
                        }}
                      >
                        {exp.period}
                      </div>
                    </div>

                    <p
                      className="text-sm mt-4"
                      style={{ color: "var(--text-muted)", lineHeight: 1.7 }}
                    >
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="tag-muted"
                          style={{ fontSize: "0.6rem" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
