import {
  updateTerm,
  removeTerm,
} from "../../../services/document/documentService";

export default function TermItem({
  term,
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
        <h4>Term & Condition</h4>

        <button
          className="remove-hotel"
          onClick={() =>
            setDocument(
              removeTerm(
                document,
                term.id
              )
            )
          }
        >
          Remove
        </button>
      </div>

      <div className="field">
        <label>Condition</label>

        <input
          value={term.text}
          placeholder="Enter term & condition..."
          onChange={(e) =>
            setDocument(
              updateTerm(
                document,
                term.id,
                e.target.value
              )
            )
          }
        />
      </div>
    </div>
  );
}