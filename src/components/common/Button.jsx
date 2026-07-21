export default function Button({
  children,
  onClick,
  type = "primary",
  disabled = false,
}) {
  const styles = {
    primary: {
      background: "#2563eb",
      color: "#fff",
    },
    secondary: {
      background: "#e5e7eb",
      color: "#111827",
    },
    danger: {
      background: "#dc2626",
      color: "#fff",
    },
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: 8,
        cursor: disabled
          ? "not-allowed"
          : "pointer",
        fontSize: 15,
        fontWeight: 600,
        marginRight: 10,
        transition: "0.2s",
        ...styles[type],
      }}
    >
      {children}
    </button>
  );
}