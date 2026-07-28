import TermItem from "./TermItem";

import {
  addTerm,
} from "../../../services/document/documentService";

export default function TermsSection({
  document,
  setDocument,
}) {
  return (
    <div className="editor-section">
      <div className="section-title">
        📜 Terms & Conditions
      </div>

      {document.termsAndConditions.map((term) => (
        <TermItem
          key={term.id}
          term={term}
          document={document}
          setDocument={setDocument}
        />
      ))}

      <button
        className="add-button"
        onClick={() =>
          setDocument(
            addTerm(document)
          )
        }
      >
        + Add Term
      </button>
    </div>
  );
}