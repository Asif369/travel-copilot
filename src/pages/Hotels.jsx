import Layout from "../components/Layout";
import { useState } from "react";

import hotels from "../data/hotels";

export default function Hotels() {
  const [search, setSearch] = useState("");

  const filtered = hotels.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <Layout title="🏨 Hotels">

      <h1>🏨 Hotels</h1>

      <input
        type="text"
        placeholder="Search hotel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: 12,
          width: "350px",
          marginBottom: 30,
          fontSize: 16
        }}
      />

      {filtered.map((hotel, index) => (

        <div
          key={index}
          style={{
            background: "white",
            padding: 20,
            borderRadius: 10,
            marginBottom: 20,
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
          }}
        >

          <h2 style={{ color: "#1976d2" }}>{hotel.name}</h2>

<p><strong>⭐ Stars:</strong> {hotel.stars}</p>

<p><strong>📍 City:</strong> {hotel.city}</p>

<p><strong>🍽 Meal Plan:</strong> {hotel.meal}</p>

<p><strong>🕑 Check-in:</strong> {hotel.checkin}</p>

<p><strong>🕛 Check-out:</strong> {hotel.checkout}</p>

<button
  onClick={() => {
    navigator.clipboard.writeText(
`Hotel: ${hotel.name}

Stars: ${hotel.stars}

City: ${hotel.city}

Meal Plan: ${hotel.meal}

Check-in: ${hotel.checkin}

Check-out: ${hotel.checkout}`
    );

    alert("Hotel copied!");
  }}
  style={{
    marginTop:20,
    padding:"10px 20px",
    border:"none",
    borderRadius:8,
    background:"#1976d2",
    color:"white",
    cursor:"pointer"
  }}
>
📋 Copy Hotel Details
</button>

        </div>

      ))}

    </Layout>
  );
}