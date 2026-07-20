export default function Topbar({ title }) {
  return (
    <div
      style={{
        height: "70px",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#1f2937"
        }}
      >
        {title}
      </h2>

      <div
        style={{
          color: "#666",
          fontSize: "15px"
        }}
      >
        👤 Reservation Executive
      </div>
    </div>
  );
}