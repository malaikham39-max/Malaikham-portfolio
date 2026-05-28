import { useState, useEffect } from "react";

const links = ["About", "Skills", "Experience", "Certificates", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "color-mix(in srgb, var(--color-surface-raised) 90%, transparent)"
          : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid var(--color-surface-border)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="font-display text-xl font-bold tracking-tight"
          style={{ color: "var(--color-brand-300)" }}
          onClick={() => handleNav("hero")}
        >
          <span style={{ color: "var(--color-accent-glow)" }}>{"<"}</span>
          Dev
          <span style={{ color: "var(--color-accent-glow)" }}>{"/>"}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleNav(link)}
                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group"
                style={{
                  color: active === link ? "var(--color-brand-200)" : "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                <span className="relative z-10">{link}</span>
                <span
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: "var(--color-surface-overlay)" }}
                />
                {active === link && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: "var(--color-accent-glow)" }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, var(--color-brand-600), var(--color-accent-glow))",
            color: "white",
            fontFamily: "var(--font-body)",
          }}
          onClick={() => handleNav("Contact")}
        >
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-0.5 w-6 rounded-full transition-all duration-300"
              style={{
                background: "var(--color-brand-300)",
                transform:
                  menuOpen && i === 0 ? "rotate(45deg) translate(4px, 4px)"
                  : menuOpen && i === 1 ? "scaleX(0)"
                  : menuOpen && i === 2 ? "rotate(-45deg) translate(4px, -4px)"
                  : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? "400px" : "0" }}
      >
        <ul
          className="px-6 pb-6 flex flex-col gap-1"
          style={{ borderTop: "1px solid var(--color-surface-border)" }}
        >
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleNav(link)}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200"
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {link}
              </button>
            </li>
          ))}
          <li className="mt-2">
            <button
              onClick={() => handleNav("Contact")}
              className="w-full px-5 py-3 rounded-full text-sm font-semibold"
              style={{
                background: "linear-gradient(135deg, var(--color-brand-600), var(--color-accent-glow))",
                color: "white",
              }}
            >
              Hire Me
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}