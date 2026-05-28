/**
 * InputField — reusable form input/textarea component
 * Props: label, id, type, placeholder, value, onChange, rows (optional — makes it a textarea)
 */
export default function InputField({
  label,
  id,
  type = "text",
  placeholder = "",
  value,
  onChange,
  rows,
  required = false,
}) {
  const sharedStyle = {
    width: "100%",
    background: "var(--color-surface-overlay)",
    border: "1px solid var(--color-surface-border)",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    color: "var(--color-text-primary)",
    fontFamily: "var(--font-body)",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    resize: rows ? "vertical" : undefined,
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = "var(--color-brand-500)";
    e.target.style.boxShadow = "0 0 0 3px color-mix(in srgb, var(--color-brand-500) 20%, transparent)";
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = "var(--color-surface-border)";
    e.target.style.boxShadow = "none";
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "var(--color-text-secondary)",
          fontFamily: "var(--font-body)",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
        }}
      >
        {label}
        {required && (
          <span style={{ color: "var(--color-accent-glow)", marginLeft: "3px" }}>*</span>
        )}
      </label>

      {rows ? (
        <textarea
          id={id}
          name={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          required={required}
          style={sharedStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          style={sharedStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      )}
    </div>
  );
}