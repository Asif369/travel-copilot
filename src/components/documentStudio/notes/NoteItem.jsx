import {
  updateImportantNote,
  removeImportantNote,
} from "../../../services/document/documentService";

export default function NoteItem({
  note,
  document,
  setDocument,
}) {
  return (
    <div className="hotel-card">
      <div
        className="hotel-card-header"
        style={{
          alignItems: "center",
        }}
      >
        <h4>Important Note</h4>

        <button
          className="remove-hotel"
          onClick={() =>
            setDocument(
              removeImportantNote(
                document,
                note.id
              )
            )
          }
        >
          Remove
        </button>
      </div>

      <div className="field">
        <label>Description</label>

        <input
          value={note.text}
          placeholder="Enter important note..."
          onChange={(e) =>
            setDocument(
              updateImportantNote(
                document,
                note.id,
                e.target.value
              )
            )
          }
        />
      </div>
    </div>
  );
}