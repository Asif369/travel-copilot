import { useState } from "react";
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
    <div style={{ padding: 40 }}>

      <h1>🗺 Tours</h1>

      <input
        type="text"
        placeholder="Search tour..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: 12,
          width: "350px",
          marginBottom: 30,
          fontSize: 16
        }}
      />

      {filtered.map((tour) => (
        <div
          key={tour.id}
          style={{
            background: "white",
            padding: 25,
            borderRadius: 15,
            marginBottom: 25,
            boxShadow: "0 5px 15px rgba(0,0,0,0.15)"
          }}
        >
          <h2>{tour.name}</h2>

          <p><b>⏳ Duration:</b> {tour.duration}</p>

          <p><b>🌍 Theme:</b> {tour.theme}</p>

          <p><b>⭐ Hotel:</b> {tour.hotelCategory}</p>

          <p><b>📅 Best Season:</b> {tour.season}</p>

          <p><b>👨‍👩‍👧 Ideal For:</b> {tour.idealFor.join(", ")}</p>

          <p><b>📍 Highlights:</b></p>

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
          >
            📋 Copy Tour Details
          </button>

        </div>
      ))}

    </div>
  );
}