import "./TripSection.css";

export default function TripSection({
  document,
  setDocument,
}) {
  const { trip } = document;

  const updateTrip = (field, value) => {
    setDocument({
      ...document,
      trip: {
        ...trip,
        [field]: value,
      },
    });
  };

  return (
    <div className="editor-section">

      <div className="section-title">
        📋 Trip Information
      </div>

      <div className="field">
        <label>Package Name</label>

        <input
          value={trip.packageName}
          onChange={(e) =>
            updateTrip("packageName", e.target.value)
          }
        />
      </div>

      <div className="field">
        <label>Destination</label>

        <input
          value={trip.destination}
          onChange={(e) =>
            updateTrip("destination", e.target.value)
          }
        />
      </div>

      <div className="two-columns">

        <div className="field">
          <label>Arrival Date</label>

          <input
            type="date"
            value={trip.arrivalDate}
            onChange={(e) =>
              updateTrip("arrivalDate", e.target.value)
            }
          />
        </div>

        <div className="field">
          <label>Departure Date</label>

          <input
            type="date"
            value={trip.departureDate}
            onChange={(e) =>
              updateTrip("departureDate", e.target.value)
            }
          />
        </div>

      </div>

      <div className="two-columns">

        <div className="field">
          <label>Days</label>

          <input
            type="number"
            value={trip.days}
            onChange={(e) =>
              updateTrip("days", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Nights</label>

          <input
            type="number"
            value={trip.nights}
            onChange={(e) =>
              updateTrip("nights", Number(e.target.value))
            }
          />
        </div>

      </div>

      <div className="field">
        <label>Language</label>

        <select
          value={trip.language}
          onChange={(e) =>
            updateTrip("language", e.target.value)
          }
        >
          <option>English</option>
          <option>Italiano</option>
          <option>Deutsch</option>
          <option>Français</option>
          <option>Español</option>
        </select>
      </div>

      <div className="two-columns">

        <div className="field">
          <label>Quotation No.</label>

          <input
            value={trip.quotationNo}
            onChange={(e) =>
              updateTrip("quotationNo", e.target.value)
            }
          />
        </div>

        <div className="field">
          <label>Quotation Date</label>

          <input
            type="date"
            value={trip.quotationDate}
            onChange={(e) =>
              updateTrip("quotationDate", e.target.value)
            }
          />
        </div>

      </div>

      <div className="two-columns">

        <div className="field">
          <label>Reservation Status</label>

          <select
            value={trip.reservationStatus}
            onChange={(e) =>
              updateTrip("reservationStatus", e.target.value)
            }
          >
            <option>Draft</option>
            <option>Sent</option>
            <option>Confirmed</option>
            <option>Cancelled</option>
          </select>
        </div>

        <div className="field">
          <label>Sales Person</label>

          <input
            value={trip.salesPerson}
            onChange={(e) =>
              updateTrip("salesPerson", e.target.value)
            }
          />
        </div>

      </div>

    </div>
  );
}