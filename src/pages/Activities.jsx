import { useState } from "react";
import activities from "../data/activities";

export default function Activities() {

  const [search, setSearch] = useState("");

  const filtered = activities.filter(activity =>
    activity.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 40 }}>

      <h1>🏕 Activities</h1>

      <input
        type="text"
        placeholder="Search activity..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding:12,
          width:"350px",
          marginBottom:30,
          fontSize:16
        }}
      />

      {filtered.map(activity => (

        <div
          key={activity.id}
          style={{
            background:"white",
            padding:25,
            borderRadius:12,
            marginBottom:20
          }}
        >

          <h2>{activity.name}</h2>

          <p><strong>📍 Location:</strong> {activity.location}</p>

          <p><strong>📂 Category:</strong> {activity.category}</p>

          <p><strong>⏳ Duration:</strong> {activity.duration}</p>

          <p><strong>📅 Best Season:</strong> {activity.bestSeason}</p>

          <p><strong>👨‍👩‍👧 Ideal For:</strong> {activity.idealFor.join(", ")}</p>

          <p>{activity.description}</p>

        </div>

      ))}

    </div>
  );

}