import "./AccommodationSection.css";

import HotelCard from "./accommodation/HotelCard";

import {
  addHotel,
} from "../../../services/document/documentService";

export default function AccommodationSection({
  document,
  setDocument,
}) {
  return (
    <div className="editor-section">

      <div className="section-title">
        🏨 Accommodation
      </div>

      {document.accommodation.map(
        (hotel, index) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            index={index}
            document={document}
            setDocument={setDocument}
          />
        )
      )}

      <button
        className="add-button"
        onClick={() =>
          setDocument(addHotel(document))
        }
      >
        + Add Hotel
      </button>

    </div>
  );
}