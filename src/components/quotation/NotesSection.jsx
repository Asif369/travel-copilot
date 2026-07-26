import "./quotation.css";

export default function NotesSection({
  document,
}) {
  if (
    !document.importantNotes ||
    document.importantNotes.length === 0
  ) {
    return null;
  }

  return (
    <section className="quotation-section">
      <h2 className="section-title">
        Important Notes
      </h2>

      <ul className="quotation-list">
        {document.importantNotes.map((note) => (
          <li key={note.id}>
            {note.text}
          </li>
        ))}
      </ul>
    </section>
  );
}