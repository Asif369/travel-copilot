import DayEditor from "./itinerary/DayEditor";

import {
  addDay,
} from "../../../services/document/documentService";

export default function ItineraryEditor({
  document,
  setDocument,
}) {
  return (
    <div className="editor-section">

      <div className="section-title">
        📅 Itinerary
      </div>

      {document.itinerary.map((day) => (
        <DayEditor
          key={day.id}
          day={day}
          document={document}
          setDocument={setDocument}
        />
      ))}

      <button
        className="add-button"
        onClick={() =>
          setDocument(addDay(document))
        }
      >
        + Add Day
      </button>

    </div>
  );
}