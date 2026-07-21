import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import excursions from "../data/excursions";

export default function Excursions() {
  const [search, setSearch] = useState("");

  const filtered = excursions.filter((excursion) =>
    excursion.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Excursions">
      <PageToolbar
        title="Excursions"
        subtitle="Browse and search excursions for your travel packages."
        current="excursions"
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
          placeholder="🔍 Search excursion..."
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

      {filtered.map((excursion) => (
        <div
          key={excursion.id}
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
            🚌 {excursion.name}
          </h2>

          <p>
            <strong>📍 Location:</strong> {excursion.location}
          </p>

          <p>
            <strong>📂 Category:</strong> {excursion.category}
          </p>

          <p>
            <strong>⏳ Duration:</strong> {excursion.duration}
          </p>

          <p>
            <strong>👨‍👩‍👧 Ideal For:</strong>{" "}
            {excursion.idealFor.join(", ")}
          </p>

          <p>
            <strong>📌 Highlights:</strong>
          </p>

          <ul>
            {excursion.highlights.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p>{excursion.description}</p>

          <button
            onClick={() => {
              navigator.clipboard.writeText(
`${excursion.name}

Location: ${excursion.location}

Category: ${excursion.category}

Duration: ${excursion.duration}

Ideal For:
${excursion.idealFor.join(", ")}

Highlights:
${excursion.highlights.join(", ")}

${excursion.description}`
              );

              alert("Excursion copied!");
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
            📋 Copy Excursion Details
          </button>
        </div>
      ))}
    </PageLayout>
  );
}