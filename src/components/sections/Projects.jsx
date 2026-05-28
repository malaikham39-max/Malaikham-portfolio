import { useState } from "react";

const filters = ["All", "Frontend", "Full-Stack", "Design"];

const projects = [
  {
    title: "Pulse Analytics",
    description:
      "Real-time analytics dashboard with interactive charts, dark-mode first design, and WebSocket data streaming.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tags: ["Full-Stack"],
    tech: ["React", "D3.js", "Node.js", "WebSocket"],
    live: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Bloom Design System",
    description:
      "Component library with 60+ accessible React components, Storybook docs, and design tokens.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",
    tags: ["Frontend", "Design"],
    tech: ["React", "TypeScript", "Storybook", "Figma"],
    live: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Nexus E-Commerce",
    description:
      "Full-stack e-commerce platform with Stripe payments, inventory management, and admin CMS.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
    tags: ["Full-Stack"],
    tech: ["Next.js", "PostgreSQL", "Stripe", "Prisma"],
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "AI Chat Interface",
    description:
      "Conversational UI for large language models with streaming responses and conversation history.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    tags: ["Frontend"],
    tech: ["React", "Tailwind", "OpenAI API", "Zustand"],
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Portfolio OS",
    description:
      "Creative portfolio inspired by a desktop OS with draggable windows and app icons.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
    tags: ["Frontend", "Design"],
    tech: ["React", "Framer Motion", "CSS Grid"],
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "TaskFlow",
    description:
      "Kanban-style project management tool with drag-and-drop, team collaboration, and real-time sync.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80",
    tags: ["Full-Stack"],
    tech: ["Vue.js", "Express", "MongoDB", "Socket.io"],
    live: "#",
    github: "#",
    featured: false,
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <section
      id="projects"
      className="py-28 px-6"
      style={{ background: "var(--color-surface-raised)" }}
    >
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          05 — Projects
        </p>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-text-primary)",
            }}
          >
            Things I&apos;ve built
          </h2>

          {/* Filter pills */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background:
                    active === f ? "var(--color-brand-600)" : "var(--color-surface-overlay)",
                  color:
                    active === f ? "white" : "var(--color-text-muted)",
                  border: `1px solid ${active === f ? "var(--color-brand-500)" : "var(--color-surface-border)"}`,
                  fontFamily: "var(--font-body)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
              style={{
                background: "var(--color-surface-overlay)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--color-surface-overlay) 0%, transparent 60%)",
                  }}
                />
                {project.featured && (
                  <span
                    className="absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-brand-600), var(--color-accent-glow))",
                      color: "white",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3
                  className="font-semibold text-base mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
                >
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-xs"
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

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.live}
                    className="flex-1 text-center py-2 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                    style={{
                      background: "var(--color-brand-600)",
                      color: "white",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 text-center py-2 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                    style={{
                      border: "1px solid var(--color-surface-border)",
                      color: "var(--color-text-secondary)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}