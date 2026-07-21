import { useState } from "react";

import knowledge from "../data/knowledge";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

export default function KnowledgeBase() {
  const [search, setSearch] = useState("");

  const filtered = knowledge.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.keywords.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Knowledge Base">
      <PageToolbar
        title="Knowledge Base"
        subtitle="Search attractions, destinations and useful travel information."
        current="knowledge"
      />

      <input
        type="text"
        placeholder="Search attractions, destinations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "350px",
          padding: "12px",
          fontSize: "16px",
          marginBottom: "30px",
          borderRadius: "10px",
          border: "1px solid #d1d5db",
        }}
      />

      {filtered.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#ffffff",
            color: "#222",
            padding: 20,
            borderRadius: 12,
            marginBottom: 20,
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>{item.title}</h2>

          <p>
            <strong>📍 Location:</strong> {item.location}
          </p>

          <p>
            <strong>📂 Category:</strong> {item.category}
          </p>

          <p>
            <strong>🗓 Best Time:</strong> {item.bestTime}
          </p>

          <p>{item.description}</p>
        </div>
      ))}
    </PageLayout>
  );
}