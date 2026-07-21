import { useMemo, useState } from "react";
import whatsappTemplates from "../data/communication/whatsapp";
import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import {
  getFavorites,
  toggleFavorite,
} from "../utils/localStorage";

import TemplateSelector from "../components/communication/TemplateSelector";
import FavoriteButton from "../components/communication/FavoriteButton";
import GeneratedMessage from "../components/communication/GeneratedMessage";

export default function WhatsAppGenerator() {
  const [language, setLanguage] = useState("English");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [template, setTemplate] = useState("");
  const [customer, setCustomer] = useState("");
  const [destination, setDestination] = useState("");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [favorites, setFavorites] = useState(getFavorites());

  const categories = [
    "All",
    ...new Set(whatsappTemplates.map((t) => t.category)),
  ];

  const filteredTemplates = useMemo(() => {
    return whatsappTemplates
      .filter((t) => {
        const matchesCategory =
          category === "All" ||
          t.category === category;

        const matchesSearch =
          t.title
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          t.category
            .toLowerCase()
            .includes(search.toLowerCase());

        return (
          matchesCategory &&
          matchesSearch
        );
      })
      .sort((a, b) => {
        const aFav = favorites.includes(a.id);
        const bFav = favorites.includes(b.id);

        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;

        return a.title.localeCompare(b.title);
      });
  }, [category, search, favorites]);

  function generateMessage() {
    if (!template) return;

    const selected =
      whatsappTemplates.find(
        (t) => t.id === template
      );

    if (!selected) return;

    let message =
      selected.messages[language];

    message = message.replaceAll(
      "{{CustomerName}}",
      customer || "Customer"
    );

    message = message.replaceAll(
      "{{Destination}}",
      destination || "your destination"
    );

    setGeneratedMessage(message);
  }

  function copyMessage() {
    navigator.clipboard.writeText(
      generatedMessage
    );

    alert("Copied!");
  }

  function clearForm() {
    setLanguage("English");
    setCategory("All");
    setSearch("");
    setTemplate("");
    setCustomer("");
    setDestination("");
    setGeneratedMessage("");
  }

  function handleFavorite() {
    setFavorites(
      toggleFavorite(template)
    );
  }

  return (
  <PageLayout title="WhatsApp Generator">
    <PageToolbar
      title="WhatsApp Generator"
      subtitle="Generate professional WhatsApp messages for your travel customers."
      current="whatsapp"
    />

    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        background: "#ffffff",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 5px 18px rgba(0,0,0,.08)",
      }}
    >

      <label>Language</label>

      <select
        value={language}
        onChange={(e) =>
          setLanguage(e.target.value)
        }
      >
        <option>English</option>
        <option>Italian</option>
      </select>

      <br />
      <br />

      <label>Category</label>

      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setTemplate("");
        }}
      >
        {categories.map((cat) => (
          <option key={cat}>
            {cat}
          </option>
        ))}
      </select>

      <br />
      <br />

      <label>Search</label>

      <input
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="Search..."
      />

      <br />
      <br />

      <TemplateSelector
        filteredTemplates={
          filteredTemplates
        }
        template={template}
        setTemplate={setTemplate}
        favorites={favorites}
      />

      <FavoriteButton
        template={template}
        favorites={favorites}
        onToggle={handleFavorite}
      />

      <br />

      <label>Customer Name</label>

      <input
        value={customer}
        onChange={(e) =>
          setCustomer(e.target.value)
        }
      />

      <br />
      <br />

      <label>Destination</label>

      <input
        value={destination}
        onChange={(e) =>
          setDestination(e.target.value)
        }
      />

      <br />
      <br />

      <button
        onClick={generateMessage}
      >
        Generate
      </button>

      <button
        onClick={clearForm}
        style={{
          marginLeft: 10,
        }}
      >
        Clear
      </button>

      <GeneratedMessage
        generatedMessage={
          generatedMessage
        }
        copyMessage={copyMessage}
      />
    </div>
    </PageLayout>
  );
}