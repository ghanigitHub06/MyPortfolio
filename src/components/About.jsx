import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { EDUCATION } from "../data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-wrapper py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <div className="section-label mb-3">// 01 — about</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            System <span style={{ color: "var(--green)" }}>Profile</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "2rem",
              }}
            >
              <div
                className="font-mono text-xs mb-4"
                style={{ color: "var(--green)", opacity: 0.6 }}
              >
                // profile.json
              </div>
              <div
                className="font-mono text-sm space-y-1"
                style={{ color: "var(--text-muted)" }}
              >
                <div>
                  <span style={{ color: "var(--cyan)" }}>{"{"}</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"name"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    "Ganesh Kumar Tirunalla"
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"role"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--green)" }}>
                    "Full Stack Developer"
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"location"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    "Hyderabad, India"
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"focus"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--cyan)" }}>
                    ["Backend", "Java", "Spring Boot"]
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"community"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--amber)" }}>
                    "21,000+ Telegram members"
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                </div>
                <div className="pl-4">
                  <span style={{ color: "var(--amber)" }}>"status"</span>
                  <span style={{ color: "var(--muted)" }}>: </span>
                  <span style={{ color: "var(--green)" }}>"open_to_work"</span>
                </div>
                <div>
                  <span style={{ color: "var(--cyan)" }}>{"}"}</span>
                </div>
              </div>
            </div>

            <div
              className="mt-6"
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.8,
                fontSize: "0.95rem",
              }}
            >
              <p className="mb-4">
                I'm an MCA graduate from Guntur, Andhra Pradesh, currently based
                in Hyderabad. I specialize in building robust backend systems
                with Java and Spring Boot, and crafting modern frontends with
                React.
              </p>
              <p>
                Beyond code, I run a{" "}
                <span style={{ color: "var(--amber)" }}>
                  21,000-member Telegram community
                </span>{" "}
                and the{" "}
                <span style={{ color: "var(--cyan)" }}>@TechJobsDailyIN</span> X
                account — helping freshers navigate tech hiring in India. I
                believe in building in public and giving back.
              </p>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div
              className="section-label mb-5"
              style={{ color: "var(--cyan)", opacity: 0.7 }}
            >
              // education.log
            </div>
            <div className="space-y-3">
              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={i}
                  custom={i + 3}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  className="card-hover"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "3px",
                    padding: "1rem 1.25rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        fontSize: "0.9rem",
                      }}
                    >
                      {edu.degree}
                    </div>
                    <div
                      className="font-mono text-xs mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {edu.institution}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="green-text font-mono text-xs font-bold">
                      {edu.score}
                    </div>
                    <div
                      className="font-mono text-xs mt-0.5"
                      style={{ color: "var(--muted)" }}
                    >
                      {edu.year}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: "3+", label: "Projects", color: "green" },
                { value: "21K+", label: "Community", color: "amber" },
                { value: "2.1K+", label: "X Followers", color: "cyan" },
              ].map(({ value, label, color }) => (
                <div
                  key={label}
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "3px",
                    padding: "1rem",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.6rem",
                      color: `var(--${color})`,
                      textShadow: `0 0 15px rgba(var(--${color}-rgb, 0,255,157),0.3)`,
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
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
