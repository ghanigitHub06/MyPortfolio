import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CURRENTLY_LEARNING } from "../data";

const colorMap = {
  green: { text: "var(--green)", glow: "rgba(0,255,157,0.4)" },
  cyan: { text: "var(--cyan)", glow: "rgba(0,229,255,0.4)" },
  amber: { text: "var(--amber)", glow: "rgba(255,179,71,0.4)" },
};

export default function CurrentlyLearning() {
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
          <div className="section-label mb-3">// 07 — learning</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Currently <span style={{ color: "var(--cyan)" }}>Loading</span>
            <span style={{ color: "var(--green)" }}>...</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CURRENTLY_LEARNING.map((item, i) => {
            const c = colorMap[item.color] || colorMap.green;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="card-hover"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontSize: "1.6rem",
                    marginBottom: "0.75rem",
                    color: c.text,
                    textShadow: `0 0 15px ${c.glow}`,
                  }}
                >
                  {item.icon}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    marginBottom: "1rem",
                    lineHeight: 1.3,
                  }}
                >
                  {item.name}
                </div>
                <div className="flex justify-between font-mono text-xs mb-1.5">
                  <span style={{ color: "var(--muted)" }}>progress</span>
                  <span style={{ color: c.text }}>{item.progress}%</span>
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
                    animate={inView ? { width: `${item.progress}%` } : {}}
                    transition={{
                      delay: i * 0.12 + 0.3,
                      duration: 1,
                      ease: "easeOut",
                    }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${c.text}, transparent)`,
                      boxShadow: `0 0 6px ${c.glow}`,
                      borderRadius: "1px",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
