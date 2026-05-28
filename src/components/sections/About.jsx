const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "40+", label: "Projects Shipped" },
  { value: "20+", label: "Happy Clients" },
  { value: "99%", label: "Satisfaction Rate" },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6" style={{ background: "var(--color-surface-raised)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          01 — About
        </p>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div>
            <h2
              className="mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.1,
                color: "var(--color-text-primary)",
              }}
            >
              Crafting digital experiences with{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-300), var(--color-accent-glow))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                purpose
              </span>
            </h2>

            <div
              className="space-y-4 text-base leading-relaxed"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
            >
              <p>
                I&apos;m a full-stack developer passionate about building clean, fast, and
                accessible web applications. I love turning complex problems into simple,
                beautiful interfaces.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring design systems,
                contributing to open source, or hunting for the perfect cup of coffee.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              {["React", "TypeScript", "Node.js", "Figma", "PostgreSQL", "Docker"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "var(--color-surface-overlay)",
                    border: "1px solid var(--color-surface-border)",
                    color: "var(--color-brand-300)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: "var(--color-surface-overlay)",
                border: "1px solid var(--color-surface-border)",
                color: "var(--color-text-primary)",
                fontFamily: "var(--font-body)",
              }}
            >
              ↓ Download Resume
            </a>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="p-6 rounded-2xl transition-all duration-300 hover:scale-105 group"
                style={{
                  background: "var(--color-surface-overlay)",
                  border: "1px solid var(--color-surface-border)",
                }}
              >
                <p
                  className="text-4xl font-bold mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    background:
                      "linear-gradient(135deg, var(--color-brand-200), var(--color-accent-glow))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {value}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}