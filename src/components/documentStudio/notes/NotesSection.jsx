import NoteItem from "./NoteItem";

import {
  addImportantNote,
} from "../../../services/document/documentService";

export default function NotesSection({
  document,
  setDocument,
}) {
  return (
    <>
      <div className="section-header">

        <h3>Important Notes</h3>

        <button
          className="add-button"
          onClick={() =>
            setDocument(
              addImportantNote(document)
            )
          }
        >
          + Add Note
        </button>

      </div>

      {document.importantNotes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          document={document}
          setDocument={setDocument}
        />
      ))}
    </>
  );
}