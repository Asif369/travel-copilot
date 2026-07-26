import InclusionItem from "./inclusions/InclusionItem";

import {
  addInclusion,
} from "../../../services/document/documentService";

export default function InclusionsSection({
  document,
  setDocument,
}) {
  return (
    <div className="editor-section">

      <div className="section-title">
        ✅ Package Includes
      </div>

      {document.inclusions.map((item) => (
        <InclusionItem
          key={item.id}
          inclusion={item}
          document={document}
          setDocument={setDocument}
        />
      ))}

      <button
        className="add-button"
        onClick={() =>
          setDocument(
            addInclusion(document)
          )
        }
      >
        + Add Inclusion
      </button>

    </div>
  );
}