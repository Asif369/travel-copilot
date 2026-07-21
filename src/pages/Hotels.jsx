import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import hotels from "../data/hotels";

export default function Hotels() {
  const [search, setSearch] = useState("");

  const filtered = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Hotels">
      <PageToolbar
        title="Hotels"
        subtitle="Browse and search hotel information for your travel packages."
        current="hotels"
      />

      <div
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 5px 18px rgba(0,0,0,.08)",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search hotel..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "450px",
            padding: "14px 16px",
            fontSize: "16px",
            border: "1px solid #d1d5db",
            borderRadius: "10px",
            outline: "none",
          }}
        />
      </div>

      {filtered.map((hotel, index) => (
        <div
          key={index}
          style={{
            background: "#ffffff",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "24px",
            boxShadow: "0 5px 18px rgba(0,0,0,.08)",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              marginBottom: "20px",
              color: "#2563eb",
            }}
          >
            🏨 {hotel.name}
          </h2>

          <p><strong>⭐ Stars:</strong> {hotel.stars}</p>

          <p><strong>📍 City:</strong> {hotel.city}</p>

          <p><strong>🍽 Meal Plan:</strong> {hotel.meal}</p>

          <p><strong>🕑 Check-in:</strong> {hotel.checkin}</p>

          <p><strong>🕛 Check-out:</strong> {hotel.checkout}</p>

          <button
            onClick={() => {
              navigator.clipboard.writeText(`Hotel: ${hotel.name}

Stars: ${hotel.stars}

City: ${hotel.city}

Meal Plan: ${hotel.meal}

Check-in: ${hotel.checkin}

Check-out: ${hotel.checkout}`);

              alert("Hotel copied!");
            }}
            style={{
              marginTop: "20px",
              padding: "12px 22px",
              border: "none",
              borderRadius: "10px",
              background: "#2563eb",
              color: "#ffffff",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "15px",
            }}
          >
            📋 Copy Hotel Details
          </button>
        </div>
      ))}
    </PageLayout>
  );
}