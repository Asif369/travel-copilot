import "./EditorPanel.css";

import CustomerSection from "./editor/reservation/CustomerSection";
import TripSection from "./editor/TripSection";
import AccommodationSection from "./editor/AccommodationSection";
import ItineraryEditor from "./editor/ItineraryEditor";

import NotesSection from "./notes/NotesSection";

export default function EditorPanel({
  document,
  setDocument,
}) {
  return (
    <aside className="editor-panel">
      <div className="editor-card">
        <div className="editor-header">
          <h2>Document Settings</h2>

          <p>
            Modify your travel document.
            Changes appear instantly in the preview.
          </p>
        </div>

        <CustomerSection
          document={document}
          setDocument={setDocument}
        />

        <TripSection
          document={document}
          setDocument={setDocument}
        />

        <AccommodationSection
          document={document}
          setDocument={setDocument}
        />

        <ItineraryEditor
          document={document}
          setDocument={setDocument}
        />

        <NotesSection
          document={document}
          setDocument={setDocument}
        />

        <button className="generate-button">
          Generate Document
        </button>
      </div>
    </aside>
  );
}