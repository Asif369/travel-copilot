import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import activities from "../data/activities";

export default function Activities() {
  const [search, setSearch] = useState("");

  const filtered = activities.filter((activity) =>
    activity.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Activities">
      <PageToolbar
        title="Activities"
        subtitle="Browse and search activities for your travel itineraries."
        current="activities"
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
          placeholder="🔍 Search activity..."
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

      {filtered.map((activity) => (
        <div
          key={activity.id}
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
            🎯 {activity.name}
          </h2>

          <p>
            <strong>📍 Location:</strong> {activity.location}
          </p>

          <p>
            <strong>📂 Category:</strong> {activity.category}
          </p>

          <p>
            <strong>⏳ Duration:</strong> {activity.duration}
          </p>

          <p>
            <strong>📅 Best Season:</strong> {activity.bestSeason}
          </p>

          <p>
            <strong>👨‍👩‍👧 Ideal For:</strong>{" "}
            {activity.idealFor.join(", ")}
          </p>

          <p>{activity.description}</p>
        </div>
      ))}
    </PageLayout>
  );
}