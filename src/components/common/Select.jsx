export default function Select({
  label,
  value,
  onChange,
  children,
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label
        style={{
          display: "block",
          marginBottom: 6,
          fontWeight: 600,
        }}
      >
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "1px solid #d1d5db",
          fontSize: 15,
          boxSizing: "border-box",
        }}
      >
        {children}
      </select>
    </div>
  );
}