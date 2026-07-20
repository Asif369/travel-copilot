import { useState } from "react";
import excursions from "../data/excursions";

export default function Excursions() {

  const [search, setSearch] = useState("");

  const filtered = excursions.filter(excursion =>
    excursion.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 40 }}>

      <h1>🚌 Excursions</h1>

      <input
        type="text"
        placeholder="Search excursion..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: 12,
          width: "350px",
          marginBottom: 30,
          fontSize: 16
        }}
      />

      {filtered.map(excursion => (

        <div
          key={excursion.id}
          style={{
            background: "white",
            padding: 25,
            borderRadius: 12,
            marginBottom: 20
          }}
        >

          <h2>{excursion.name}</h2>

          <p><strong>📍 Location:</strong> {excursion.location}</p>

          <p><strong>📂 Category:</strong> {excursion.category}</p>

          <p><strong>⏳ Duration:</strong> {excursion.duration}</p>

          <p><strong>👨‍👩‍👧 Ideal For:</strong> {excursion.idealFor.join(", ")}</p>

          <p><strong>📌 Highlights:</strong></p>

          <ul>
            {excursion.highlights.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p>{excursion.description}</p>

        </div>

      ))}

    </div>
  );

}