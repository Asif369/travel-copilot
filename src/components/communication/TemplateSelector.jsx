export default function TemplateSelector({
  filteredTemplates,
  template,
  setTemplate,
  favorites,
}) {
  return (
    <>
      <label>Template</label>

      <select
        value={template}
        onChange={(e) => setTemplate(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 15,
        }}
      >
        <option value="">Select Template</option>

        {filteredTemplates.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {favorites.includes(item.id)
              ? "⭐ "
              : ""}
            {item.title}
          </option>
        ))}
      </select>
    </>
  );
}