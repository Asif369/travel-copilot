import { Link } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },

  { name: "Hotels", path: "/hotels" },

  { name: "Tours", path: "/tours" },

  { name: "Activities", path: "/activities" },

  { name: "Excursions", path: "/excursions" },

  { name: "Knowledge Base", path: "/knowledge" },

  { name: "Travel Document Studio", path: "/documents" },

  { name: "Itinerary Library", path: "/itineraries" },

  { name: "Email Generator", path: "/email" },

  { name: "WhatsApp Generator", path: "/whatsapp" },

  { name: "Settings", path: "/settings" },
];

export default function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        background: "#1f2937",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>🌍 Travel Copilot</h2>

      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            display: "block",
            color: "white",
            textDecoration: "none",
            padding: "12px 0",
            fontSize: "16px",
          }}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}