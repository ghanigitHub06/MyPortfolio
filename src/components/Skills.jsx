import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SKILLS, SKILL_BADGES } from "../data";

const categoryColors = {
  Backend: "green",
  Frontend: "cyan",
  "Data & Infra": "amber",
  Analytics: "cyan",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("Backend");

  const color = categoryColors[activeCategory] || "green";
  const colorVar = `var(--${color})`;

  return (
    <section id="skills" className="section-wrapper py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">// 04 — skills</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Tech <span style={{ color: "var(--cyan)" }}>Stack</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Category tabs + bars */}
          <div className="lg:col-span-3">
            {/* Category selector */}
            <div className="flex gap-1 mb-8 flex-wrap">
              {Object.keys(SKILLS).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="font-mono text-xs px-3 py-1.5 transition-all duration-200"
                  style={{
                    background:
                      activeCategory === cat
                        ? `rgba(var(--${categoryColors[cat]}-rgb, 0,255,157), 0.08)`
                        : "transparent",
                    border:
                      activeCategory === cat
                        ? `1px solid ${colorVar}`
                        : "1px solid var(--border)",
                    color:
                      activeCategory === cat ? colorVar : "var(--text-muted)",
                    borderRadius: "2px",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Skill bars */}
            <div className="space-y-4">
              {SKILLS[activeCategory].map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <div className="flex justify-between font-mono text-xs mb-1.5">
                    <span style={{ color: "var(--text-primary)" }}>
                      {skill.name}
                    </span>
                    <span style={{ color: colorVar }}>{skill.level}%</span>
                  </div>
                  <div
                    style={{
                      height: "2px",
                      background: "var(--border)",
                      borderRadius: "1px",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{
                        delay: i * 0.08 + 0.2,
                        duration: 1,
                        ease: "easeOut",
                      }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, ${colorVar}, var(--cyan))`,
                        boxShadow: `0 0 6px ${colorVar}66`,
                        borderRadius: "1px",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Badge cloud */}
          <div className="lg:col-span-2">
            <div
              className="font-mono text-xs mb-5"
              style={{ color: "var(--text-muted)" }}
            >
              // all_technologies[]
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILL_BADGES.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className="skill-badge"
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "var(--green)",
                      opacity: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  {badge}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
