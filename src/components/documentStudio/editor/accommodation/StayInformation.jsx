import "./StayInformation.css";

export default function StayInformation({
  hotel,
  document,
  setDocument,
  updateHotel,
}) {
  const handleChange = (field, value) => {
    setDocument(
      updateHotel(document, hotel.id, field, value)
    );
  };

  return (
    <div className="stay-information">

      <div className="stay-title">
        Stay Information
      </div>

      <div className="stay-grid">

        <div className="field">
          <label>Check In</label>
          <input
            type="date"
            value={hotel.checkIn || ""}
            onChange={(e) =>
              handleChange("checkIn", e.target.value)
            }
          />
        </div>

        <div className="field">
          <label>Check Out</label>
          <input
            type="date"
            value={hotel.checkOut || ""}
            onChange={(e) =>
              handleChange("checkOut", e.target.value)
            }
          />
        </div>

        <div className="field">
          <label>Nights</label>
          <input
            type="number"
            min="0"
            value={hotel.nights ?? ""}
            onChange={(e) =>
              handleChange("nights", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Adults</label>
          <input
            type="number"
            min="0"
            value={hotel.adults ?? ""}
            onChange={(e) =>
              handleChange("adults", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Children</label>
          <input
            type="number"
            min="0"
            value={hotel.children ?? ""}
            onChange={(e) =>
              handleChange("children", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Infants</label>
          <input
            type="number"
            min="0"
            value={hotel.infants ?? ""}
            onChange={(e) =>
              handleChange("infants", Number(e.target.value))
            }
          />
        </div>

      </div>

      <div className="field">
        <label>Remarks</label>

        <textarea
          rows="3"
          value={hotel.remarks || ""}
          onChange={(e) =>
            handleChange("remarks", e.target.value)
          }
          placeholder="Special requests, honeymoon, early check-in, notes..."
        />
      </div>

    </div>
  );
}