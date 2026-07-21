export default function Badge({
  children,
}) {
  return (
    <span
      style={{
        display: "inline-block",
        background: "#2563eb",
        color: "#fff",
        padding: "4px 10px",
        borderRadius: 20,
        fontSize: 12,
        marginRight: 6,
      }}
    >
      {children}
    </span>
  );
}