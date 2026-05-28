import { useState } from "react";
import InputField from "../ui/InputField";
import mailjs from '@emailjs/browser'
const socials = [
  { label: "GitHub", href: "#", icon: "⌥" },
  { label: "LinkedIn", href: "#", icon: "◈" },
  { label: "Twitter / X", href: "#", icon: "◉" },
  { label: "Email", href: "mailto:hello@example.com", icon: "✉" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const severID= "service_w32m7y3"
    const templateID= "template_gv9dqtf"
    const publicKey= "x5syOBDk0qViBxJpZ"

    mailjs.send(
      severID,
      templateID,
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      publicKey
    ).then()
    console.log(form)
    setStatus("sending");
    // Replace with your actual form endpoint (e.g. Formspree, EmailJS, API route)
    await new Promise((r) => setTimeout(r, 1500)); // simulated delay
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ background: "var(--color-surface-base)" }}
    >
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent-glow)", fontFamily: "var(--font-mono)" }}
        >
          07 — Contact
        </p>

        <h2
          className="mb-4"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "var(--color-text-primary)",
          }}
        >
          Let&apos;s work together
        </h2>

        <p
          className="mb-14 max-w-lg"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}
        >
          Have a project in mind or just want to say hi? My inbox is always open.
          I&apos;ll get back to you within 24 hours.
        </p>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            {status === "sent" ? (
              <div
                className="flex flex-col items-center justify-center text-center p-12 rounded-2xl"
                style={{
                  background: "var(--color-surface-raised)",
                  border: "1px solid var(--color-brand-600)",
                }}
              >
                <div
                  className="text-5xl mb-4 animate-float"
                  style={{ color: "var(--color-brand-300)" }}
                >
                  ✓
                </div>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  Message sent!
                </h3>
                <p style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}>
                  Thanks for reaching out. I&apos;ll be in touch soon.
                </p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                  style={{
                    border: "1px solid var(--color-surface-border)",
                    color: "var(--color-text-secondary)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl flex flex-col gap-5"
                style={{
                  background: "var(--color-surface-raised)",
                  border: "1px solid var(--color-surface-border)",
                }}
              >
                {/* Name */}
                <InputField
                  label="Your Name"
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                {/* Email */}
                <InputField
                  label="Email Address"
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                {/* Message */}
                <InputField
                  label="Message"
                  id="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-brand-600), var(--color-accent-glow))",
                    color: "white",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {status === "sending" ? "Sending…" : "Send Message →"}
                </button>
              </form>
            )}
          </div>

          {/* Info — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Quick info */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              <h3
                className="font-semibold mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text-primary)",
                  fontSize: "1rem",
                }}
              >
                Quick info
              </h3>
              {[
                { icon: "📍", label: "Location", value: "Remote / Worldwide" },
                { icon: "⚡", label: "Response time", value: "Within 24h" },
                { icon: "🤝", label: "Open to", value: "Freelance & Full-time" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 mb-4 last:mb-0">
                  <span className="text-xl leading-none mt-0.5">{item.icon}</span>
                  <div>
                    <p
                      className="text-xs uppercase tracking-wider"
                      style={{
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{
                        color: "var(--color-text-secondary)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              <h3
                className="font-semibold mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text-primary)",
                  fontSize: "1rem",
                }}
              >
                Find me online
              </h3>
              <div className="flex flex-col gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      background: "var(--color-surface-overlay)",
                      color: "var(--color-text-secondary)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                    }}
                  >
                    <span style={{ color: "var(--color-brand-300)", fontSize: "1rem" }}>
                      {s.icon}
                    </span>
                    {s.label}
                    <span className="ml-auto" style={{ color: "var(--color-text-muted)" }}>
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div
        className="mt-24 pt-8 text-center"
        style={{ borderTop: "1px solid var(--color-surface-border)" }}
      >
        <p
          className="text-sm"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}
        >
          Designed &amp; built with ♥ · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}