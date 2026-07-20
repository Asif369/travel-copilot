import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div
      style={{
        padding: "40px",
        background: "#121826",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", fontSize: "42px" }}>
        🌍 Travel Copilot
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#ccc",
          marginBottom: "40px",
        }}
      >
        Professional AI Assistant for Reservation Executives
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "25px",
        }}
      >
        <MenuCard title="🏨 Hotels" link="/hotels" />
        <MenuCard title="🗺 Tours" link="/tours" />
        <MenuCard title="🏕️ Activities" link="/activities" />
        <MenuCard title="🚌 Excursions" link="/excursions" />
        <MenuCard title="📧 Email Generator" link="/email" />
        <MenuCard title="💬 WhatsApp Generator" link="/whatsapp" />
        <MenuCard title="📚 Knowledge Base" link="/knowledge" />
        <MenuCard title="⚙ Settings" link="/settings" />
        <MenuCard
title="💰 Quote Builder"
link="/quote"
/>
        <MenuCard
title="📄 Itinerary Library"
link="/itineraries"
/>
      </div>
    </div>
  );
}

function MenuCard({ title, link }) {
  return (
    <Link
      to={link}
      style={{
        textDecoration: "none",
      }}
    >
      <div
        style={{
          background: "white",
          color: "#222",
          padding: "40px",
          borderRadius: "15px",
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.3s",
          boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
        }}
      >
        {title}
      </div>
    </Link>
  );
}

export default Dashboard;