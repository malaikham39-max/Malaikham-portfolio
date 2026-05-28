const certificates = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "Nov 2024",
    credential: "AWS-SAA-C03-XXXXX",
    icon: "☁",
    color: "var(--color-accent-gold)",
  },
  {
    title: "Meta Frontend Developer",
    issuer: "Meta / Coursera",
    date: "Aug 2024",
    credential: "META-FE-XXXXX",
    icon: "◈",
    color: "var(--color-brand-300)",
  },
  {
    title: "Google UX Design Certificate",
    issuer: "Google / Coursera",
    date: "May 2024",
    credential: "GOOGLE-UX-XXXXX",
    icon: "◉",
    color: "var(--color-accent-ice)",
  },
  {
    title: "TypeScript Deep Dive",
    issuer: "Zero to Mastery",
    date: "Jan 2024",
    credential: "ZTM-TS-XXXXX",
    icon: "⬡",
    color: "var(--color-accent-glow)",
  },
  {
    title: "Docker & Kubernetes Bootcamp",
    issuer: "Udemy",
    date: "Oct 2023",
    credential: "UDEMY-DK-XXXXX",
    icon: "◫",
    color: "var(--color-brand-400)",
  },
  {
    title: "PostgreSQL for Developers",
    issuer: "PostgreSQL Academy",
    date: "Jul 2023",
    credential: "PGA-PG-XXXXX",
    icon: "◬",
    color: "var(--color-accent-gold)",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-28 px-6"
      style={{ background: "var(--color-surface-base)" }}
    >
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          04 — Certificates
        </p>

        <h2
          className="mb-14"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "var(--color-text-primary)",
          }}
        >
          Credentials &amp; learning
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="group relative p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
              style={{
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 30px -8px ${cert.color}`,
                }}
              />

              {/* Icon */}
              <div
                className="text-3xl mb-4"
                style={{ color: cert.color }}
              >
                {cert.icon}
              </div>

              <h3
                className="font-semibold mb-1.5 leading-snug"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text-primary)",
                  fontSize: "0.95rem",
                }}
              >
                {cert.title}
              </h3>

              <p
                className="text-sm mb-4"
                style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
              >
                {cert.issuer}
              </p>

              <div className="flex items-center justify-between">
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}
                >
                  {cert.date}
                </span>
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{
                    background: "var(--color-surface-overlay)",
                    color: cert.color,
                    fontFamily: "var(--font-mono)",
                    border: `1px solid color-mix(in srgb, ${cert.color} 30%, transparent)`,
                  }}
                >
                  Verified ✓
                </span>
              </div>

              {/* Credential ID */}
              <p
                className="mt-3 text-xs truncate"
                style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}
              >
                ID: {cert.credential}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}