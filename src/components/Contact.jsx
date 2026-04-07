import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FiMail,
  FiPhone,
  FiLinkedin,
  FiGithub,
  FiTwitter,
  FiSend,
} from "react-icons/fi";

const CONTACT_LINKS = [
  {
    icon: FiMail,
    label: "Email",
    value: "ganeshtirunalla06@gmail.com",
    href: "mailto:ganeshtirunalla06@gmail.com",
    color: "green",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+91-7288856588",
    href: "tel:+917288856588",
    color: "cyan",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "ganesh-kumar-tirunalla",
    href: "https://linkedin.com/in/ganesh-kumar-tirunalla-39609024a",
    color: "cyan",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "ganeshtirunalla06",
    href: "https://github.com/ganeshtirunalla06",
    color: "green",
  },
  {
    icon: FiTwitter,
    label: "X / Twitter",
    value: "@TechJobsDailyIN",
    href: "https://x.com/TechJobsDailyIN",
    color: "amber",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.open(
      `mailto:ganeshtirunalla06@gmail.com?subject=${subject}&body=${body}`,
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-wrapper py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">// 08 — contact</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Open <span style={{ color: "var(--green)" }}>Channel</span>
          </h2>
          <p
            className="mt-3 text-sm"
            style={{ color: "var(--text-muted)", maxWidth: "420px" }}
          >
            I'm actively looking for full-time roles in Backend / Full Stack
            development. Let's connect — recruiters welcome.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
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
                className="font-mono text-xs mb-6"
                style={{ color: "var(--green)", opacity: 0.6 }}
              >
                $ ./send_message.sh
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    className="font-mono text-xs block mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    name*
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="terminal-input"
                    style={{ borderRadius: "2px" }}
                  />
                </div>
                <div>
                  <label
                    className="font-mono text-xs block mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    email*
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="terminal-input"
                    style={{ borderRadius: "2px" }}
                  />
                </div>
                <div>
                  <label
                    className="font-mono text-xs block mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    message*
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the opportunity..."
                    className="terminal-input"
                    style={{ borderRadius: "2px", resize: "vertical" }}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full justify-center"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  <FiSend size={12} />
                  <span>{sent ? "Message Sent! ✓" : "./send_message"}</span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-3"
          >
            {CONTACT_LINKS.map((link, i) => {
              const colorVar = `var(--${link.color})`;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href.startsWith("mailto") ||
                    link.href.startsWith("tel")
                      ? "_self"
                      : "_blank"
                  }
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.4, duration: 0.5 }}
                  whileHover={{ x: 6, transition: { duration: 0.15 } }}
                  className="card-hover flex items-center gap-4 group"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    padding: "1.25rem 1.5rem",
                    textDecoration: "none",
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "3px",
                      background: `rgba(0,0,0,0.3)`,
                      border: `1px solid ${colorVar}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <link.icon size={15} style={{ color: colorVar }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-mono text-xs mb-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {link.label}
                    </div>
                    <div
                      className="text-sm font-mono truncate"
                      style={{ color: colorVar }}
                    >
                      {link.value}
                    </div>
                  </div>
                  <div
                    className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: colorVar }}
                  >
                    →
                  </div>
                </motion.a>
              );
            })}

            {/* Availability */}
            <div
              style={{
                background: "rgba(0,255,157,0.04)",
                border: "1px solid rgba(0,255,157,0.15)",
                borderRadius: "4px",
                padding: "1.25rem",
                marginTop: "1rem",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "var(--green)",
                    boxShadow: "0 0 8px var(--green)",
                    animation: "green-pulse 2s ease-in-out infinite",
                  }}
                />
                <span className="font-mono text-xs green-text">
                  AVAILABLE FOR WORK
                </span>
              </div>
              <p
                className="text-sm"
                style={{ color: "var(--text-muted)", lineHeight: 1.6 }}
              >
                Actively looking for Full Stack / Backend Developer roles. Based
                in Hyderabad · Immediate joiner.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
