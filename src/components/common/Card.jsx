export default function Card({
  children,
  title,
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 24,
        marginBottom: 20,
        boxShadow:
          "0 3px 10px rgba(0,0,0,.08)",
      }}
    >
      {title && (
        <h2
          style={{
            marginTop: 0,
            marginBottom: 20,
          }}
        >
          {title}
        </h2>
      )}

      {children}
    </div>
  );
}