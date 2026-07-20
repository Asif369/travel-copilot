import itineraries from "../data/itineraries";
import Layout from "../components/Layout";
import { useState } from "react";

const copyItinerary = (trip) => {
  const text = `
${trip.name}

Duration: ${trip.duration}
Hotel: ${trip.hotel}
Meals: ${trip.meals}
Destination: ${trip.destination}

Highlights:
${trip.highlights.join("\n")}

${trip.description}
`;

  navigator.clipboard.writeText(text);
  alert("Itinerary copied!");
};

export default function Itineraries() {
    const [search, setSearch] = useState("");
    const filtered = itineraries.filter((trip) =>
  (
    trip.name +
    trip.destination +
    trip.hotel +
    trip.duration +
    trip.description
  )
    .toLowerCase()
    .includes(search.toLowerCase())
);
  return (
    <Layout title="📄 Itinerary Library">
      <h1>📄 Itinerary Library</h1>

      <p style={{ fontSize: "18px" }}>
        Search all AFAQ itineraries here.
      </p>

     <input
  type="text"
  placeholder="Search itinerary..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
          padding: "12px",
          width: "350px",
          fontSize: "16px",
          marginBottom: "30px"
        }}
      />

     {filtered.map((trip) => (
  <div
    key={trip.id}
    style={{
      background: "white",
      color: "#222",
      padding: "25px",
      borderRadius: "12px",
      marginBottom: "20px"
    }}
  >
    <h2>{trip.title}</h2>

    <p><strong>Duration:</strong> {trip.duration}</p>

    <h3>🏨 Hotel Options</h3>

{trip.hotels.map((hotel, index) => (

<div key={index} style={{marginBottom:"15px"}}>

<p><strong>{hotel.name}</strong></p>

<p>Room: {hotel.room}</p>

<p>Price: USD {hotel.pricePerPerson}</p>

</div>

))}

    <h3>📅 Daily Program</h3>

{trip.itinerary.map((day) => (

<div
key={day.day}
style={{
marginBottom:"18px",
paddingBottom:"12px",
borderBottom:"1px solid #ddd"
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

{trip.mealPlans.map((meal,index)=>(

<div key={index} style={{marginBottom:"20px"}}>

<p>

<strong>{meal.type}</strong>

</p>

<p>{meal.description}</p>

<p>

Juweira: USD {meal.juweira}

</p>

<p>

Fanar: USD {meal.fanar}

</p>

<p>

Hilton: USD {meal.hilton}

</p>

</div>

))}

    <button
    onClick={() => copyItinerary(trip)}
    style={{
        padding: "12px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#1976d2",
        color: "white",
        cursor: "pointer"
      }}
    >
      📋 Copy Itinerary
    </button>
  </div>
))}
    </Layout>
  );
}