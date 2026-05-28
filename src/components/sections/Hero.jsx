import { useEffect, useRef } from "react";

export default function Hero() {
  const blobRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (!blobRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      blobRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-surface-base)" }}
    >
      {/* Ambient blob */}
      <div
        ref={blobRef}
        className="pointer-events-none absolute"
        style={{
          top: "50%",
          left: "50%",
          width: "700px",
          height: "700px",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--color-brand-600) 30%, transparent) 0%, transparent 70%)",
          transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          filter: "blur(40px)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-brand-400) 1px, transparent 1px), linear-gradient(90deg, var(--color-brand-400) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 animate-fade-up"
          style={{
            background: "var(--color-surface-overlay)",
            border: "1px solid var(--color-surface-border)",
            color: "var(--color-brand-300)",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--color-accent-glow)" }}
          />
          Available for work
        </div>

        {/* Heading */}
        <h1
          className="text-glow mb-4 animate-fade-up delay-100"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "var(--color-text-primary)",
          }}
        >
          Hi, I&apos;m{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, var(--color-brand-300), var(--color-accent-glow))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Your Name
          </span>
        </h1>

        {/* Sub-heading */}
        <p
          className="text-xl md:text-2xl mb-6 animate-fade-up delay-200"
          style={{
            color: "var(--color-text-secondary)",
            fontFamily: "var(--font-body)",
            fontWeight: 400,
          }}
        >
          Full-Stack Developer &amp; UI Craftsman
        </p>

        <p
          className="max-w-xl mx-auto mb-10 text-base leading-relaxed animate-fade-up delay-300"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}
        >
          I build pixel-perfect, performant web applications that live at the intersection
          of beautiful design and solid engineering.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-400">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 animate-pulse-glow"
            style={{
              background:
                "linear-gradient(135deg, var(--color-brand-600), var(--color-accent-glow))",
              color: "white",
              fontFamily: "var(--font-body)",
            }}
          >
            View Projects →
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{
              border: "1px solid var(--color-surface-border)",
              background: "var(--color-surface-overlay)",
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-body)",
            }}
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
          style={{ color: "var(--color-text-muted)" }}
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <div
            className="w-px h-10 rounded-full"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-brand-500), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}