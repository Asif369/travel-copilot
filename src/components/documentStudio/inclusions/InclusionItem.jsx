import {
  updateInclusion,
  removeInclusion,
} from "../../../../services/document/documentService";

export default function InclusionItem({
  inclusion,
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

        <h4>Inclusion</h4>

        <button
          className="remove-hotel"
          onClick={() =>
            setDocument(
              removeInclusion(
                document,
                inclusion.id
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
          value={inclusion.text}
          placeholder="Enter inclusion..."
          onChange={(e) =>
            setDocument(
              updateInclusion(
                document,
                inclusion.id,
                e.target.value
              )
            )
          }
        />

      </div>

    </div>
  );
}