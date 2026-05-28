const experiences = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    period: "2023 – Present",
    type: "Full-time",
    description:
      "Led the redesign of the main product dashboard, improving user engagement by 35%. Mentored a team of 4 junior developers and established frontend best practices.",
    tech: ["React", "TypeScript", "GraphQL", "Storybook"],
  },
  {
    role: "Full-Stack Developer",
    company: "Startup Studio",
    period: "2022 – 2023",
    type: "Full-time",
    description:
      "Built and shipped 3 SaaS products from zero to launch. Handled everything from database design to pixel-perfect UI implementation.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    role: "Frontend Developer",
    company: "Digital Agency Co.",
    period: "2021 – 2022",
    type: "Contract",
    description:
      "Developed responsive websites and web apps for 15+ clients across e-commerce, healthcare, and fintech verticals.",
    tech: ["Vue.js", "Nuxt", "Tailwind", "Figma"],
  },
  {
    role: "Junior Developer",
    company: "Freelance",
    period: "2020 – 2021",
    type: "Freelance",
    description:
      "Kickstarted my career building websites for small businesses and learning modern web technologies at an accelerated pace.",
    tech: ["HTML/CSS", "JavaScript", "WordPress", "PHP"],
  },
];

const typeColors = {
  "Full-time": { bg: "color-mix(in srgb, var(--color-brand-600) 20%, transparent)", color: "var(--color-brand-300)" },
  Contract:    { bg: "color-mix(in srgb, var(--color-accent-gold) 15%, transparent)", color: "var(--color-accent-gold)" },
  Freelance:   { bg: "color-mix(in srgb, var(--color-accent-ice) 15%, transparent)", color: "var(--color-accent-ice)" },
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 px-6"
      style={{ background: "var(--color-surface-raised)" }}
    >
      <div className="max-w-4xl mx-auto">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          03 — Experience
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
          Where I&apos;ve worked
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px ml-3 md:ml-5"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-brand-600), transparent)",
            }}
          />

          <div className="space-y-10 pl-10 md:pl-14">
            {experiences.map((exp, i) => (
              <div key={i} className="relative group">
                {/* Dot */}
                <div
                  className="absolute -left-10 md:-left-14 top-2 w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 group-hover:scale-150"
                  style={{
                    background: "var(--color-brand-600)",
                    borderColor: "var(--color-brand-400)",
                    boxShadow: "0 0 12px var(--color-brand-500)",
                  }}
                />

                <div
                  className="p-6 rounded-2xl transition-all duration-300 group-hover:scale-[1.01]"
                  style={{
                    background: "var(--color-surface-overlay)",
                    border: "1px solid var(--color-surface-border)",
                  }}
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3
                        className="font-semibold text-lg"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-text-primary)",
                        }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "var(--color-brand-300)", fontFamily: "var(--font-body)" }}
                      >
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: typeColors[exp.type]?.bg,
                          color: typeColors[exp.type]?.color,
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {exp.type}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}
                      >
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
                  >
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs"
                        style={{
                          background: "var(--color-surface-base)",
                          color: "var(--color-text-muted)",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}