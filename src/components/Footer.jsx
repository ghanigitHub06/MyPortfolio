import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "2rem 1.5rem",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className="font-mono text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <span className="green-text">ganesh@portfolio</span>
          <span style={{ color: "var(--muted)" }}>:~$</span>
          <span className="ml-2" style={{ color: "var(--text-primary)" }}>
            Built with React + Vite · Designed with intent · © 2025
          </span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: FiGithub, href: "https://github.com/ganeshtirunalla06" },
            {
              icon: FiLinkedin,
              href: "https://linkedin.com/in/ganesh-kumar-tirunalla-39609024a",
            },
            { icon: FiTwitter, href: "https://x.com/TechJobsDailyIN" },
            { icon: FiMail, href: "mailto:ganeshtirunalla06@gmail.com" },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "var(--muted)",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--green)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--muted)")
              }
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto mt-3 font-mono text-xs text-center"
        style={{ color: "var(--muted)", opacity: 0.5 }}
      >
        process exited with code 0 · have a great day ✓
      </div>
    </footer>
  );
}
