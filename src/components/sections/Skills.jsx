const categories = [
  {
    title: "Frontend",
    icon: "◈",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Vue.js", level: 75 },
    ],
  },
  {
    title: "Backend",
    icon: "◉",
    skills: [
      { name: "Node.js / Express", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "Python / FastAPI", level: 78 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "◫",
    skills: [
      { name: "Docker / K8s", level: 75 },
      { name: "CI/CD (GitHub Actions)", level: 85 },
      { name: "AWS / Vercel", level: 80 },
      { name: "Git", level: 95 },
    ],
  },
  {
    title: "Design",
    icon: "◬",
    skills: [
      { name: "Figma", level: 85 },
      { name: "Framer", level: 72 },
      { name: "UI/UX Principles", level: 88 },
      { name: "Motion Design", level: 68 },
    ],
  },
];

function SkillBar({ name, level }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span
          className="text-sm font-medium"
          style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
        >
          {name}
        </span>
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--color-brand-300)", fontFamily: "var(--font-mono)" }}
        >
          {level}%
        </span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "var(--color-surface-base)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${level}%`,
            background:
              "linear-gradient(90deg, var(--color-brand-600), var(--color-accent-glow))",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6" style={{ background: "var(--color-surface-base)" }}>
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          02 — Skills
        </p>

        <h2
          className="mb-14"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            lineHeight: 1.1,
            color: "var(--color-text-primary)",
          }}
        >
          My technical toolkit
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="p-7 rounded-2xl transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="text-2xl"
                  style={{ color: "var(--color-brand-400)" }}
                >
                  {cat.icon}
                </span>
                <h3
                  className="font-semibold text-lg"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {cat.title}
                </h3>
              </div>
              {cat.skills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}