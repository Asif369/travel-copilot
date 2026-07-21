import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import tours from "../data/tours";

export default function Tours() {
  const [search, setSearch] = useState("");

  const filtered = tours.filter((tour) =>
    (
      tour.name +
      " " +
      tour.theme +
      " " +
      tour.highlights.join(" ")
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Tours">
      <PageToolbar
        title="Tours"
        subtitle="Browse and search tour packages for your customers."
        current="tours"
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
          placeholder="🔍 Search tour..."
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

      {filtered.map((tour) => (
        <div
          key={tour.id}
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
            🗺️ {tour.name}
          </h2>

          <p>
            <strong>⏳ Duration:</strong> {tour.duration}
          </p>

          <p>
            <strong>🌍 Theme:</strong> {tour.theme}
          </p>

          <p>
            <strong>⭐ Hotel:</strong> {tour.hotelCategory}
          </p>

          <p>
            <strong>📅 Best Season:</strong> {tour.season}
          </p>

          <p>
            <strong>👨‍👩‍👧 Ideal For:</strong>{" "}
            {tour.idealFor.join(", ")}
          </p>

          <p>
            <strong>📍 Highlights:</strong>
          </p>

          <ul>
            {tour.highlights.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>

          <p>{tour.description}</p>

          <button
            onClick={() => {
              navigator.clipboard.writeText(
`${tour.name}

Duration: ${tour.duration}

Theme: ${tour.theme}

Season: ${tour.season}

Highlights:
${tour.highlights.join(", ")}

${tour.description}`
              );

              alert("Tour copied!");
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
            📋 Copy Tour Details
          </button>
        </div>
      ))}
    </PageLayout>
  );
}