import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import itineraries from "../data/itineraries";

const copyItinerary = (trip) => {
  const text = `
${trip.title}

Duration: ${trip.duration}

Destination: ${trip.destination || "-"}

Hotel Options:
${trip.hotels
  .map(
    (hotel) =>
      `${hotel.name}
Room: ${hotel.room}
Price: USD ${hotel.pricePerPerson}`
  )
  .join("\n\n")}

Daily Program:
${trip.itinerary
  .map(
    (day) =>
      `Day ${day.day}: ${day.title}
${day.description}`
  )
  .join("\n\n")}
`;

  navigator.clipboard.writeText(text);
  alert("Itinerary copied!");
};

export default function Itineraries() {
  const [search, setSearch] = useState("");

  const filtered = itineraries.filter((trip) =>
    (
      trip.title +
      (trip.destination || "") +
      trip.duration +
      JSON.stringify(trip.hotels) +
      JSON.stringify(trip.itinerary)
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Itinerary Library">
      <PageToolbar
        title="Itinerary Library"
        subtitle="Browse, search and copy professional itineraries for your customers."
        current="itineraries"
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
          placeholder="🔍 Search itinerary..."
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

      {filtered.map((trip) => (
        <div
          key={trip.id}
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
            📄 {trip.title}
          </h2>

          <p>
            <strong>⏳ Duration:</strong> {trip.duration}
          </p>

          {trip.destination && (
            <p>
              <strong>📍 Destination:</strong> {trip.destination}
            </p>
          )}

          <h3>🏨 Hotel Options</h3>

          {trip.hotels.map((hotel, index) => (
            <div
              key={index}
              style={{
                marginBottom: "18px",
                padding: "14px",
                borderRadius: "10px",
                background: "#f8fafc",
              }}
            >
              <p>
                <strong>{hotel.name}</strong>
              </p>

              <p>Room: {hotel.room}</p>

              <p>Price: USD {hotel.pricePerPerson}</p>
            </div>
          ))}

          <h3>📅 Daily Program</h3>

          {trip.itinerary.map((day) => (
            <div
              key={day.day}
              style={{
                marginBottom: "18px",
                paddingBottom: "14px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <p>
                <strong>Day {day.day}</strong>
              </p>

              <p>
                <strong>{day.title}</strong>
              </p>

              <p>{day.description}</p>
            </div>
          ))}

          <h3>🍽 Meal Plans</h3>

          {trip.mealPlans.map((meal, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                padding: "14px",
                borderRadius: "10px",
                background: "#f8fafc",
              }}
            >
              <p>
                <strong>{meal.type}</strong>
              </p>

              <p>{meal.description}</p>

              <p>Juweira: USD {meal.juweira}</p>

              <p>Fanar: USD {meal.fanar}</p>

              <p>Hilton: USD {meal.hilton}</p>
            </div>
          ))}

          <button
            onClick={() => copyItinerary(trip)}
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
            📋 Copy Itinerary
          </button>
        </div>
      ))}
    </PageLayout>
  );
}