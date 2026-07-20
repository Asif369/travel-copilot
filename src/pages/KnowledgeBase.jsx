import { useState } from "react";
import knowledge from "../data/knowledge";

export default function KnowledgeBase() {
  const [search, setSearch] = useState("");

  const filtered = knowledge.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.location.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.keywords.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 40 }}>

      <h1>🧠 Knowledge Base</h1>

      <input
        type="text"
        placeholder="Search attractions, destinations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "350px",
          padding: "12px",
          fontSize: "16px",
          marginBottom: "30px"
        }}
      />

      {filtered.map(item => (

        <div
          key={item.id}
          style={{
            background: "#ffffff",
            color: "#222",
            padding: 20,
            borderRadius: 10,
            marginBottom: 20,
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
          }}
        >

          <h2>{item.title}</h2>

          <p><strong>📍 Location:</strong> {item.location}</p>

          <p><strong>📂 Category:</strong> {item.category}</p>

          <p><strong>🗓 Best Time:</strong> {item.bestTime}</p>

          <p>{item.description}</p>

        </div>

      ))}

    </div>
  );
}