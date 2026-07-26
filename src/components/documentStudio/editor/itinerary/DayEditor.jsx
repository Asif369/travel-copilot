import {
  updateDay,
  removeDay,
} from "../../../../services/document/documentService";

export default function DayEditor({
  day,
  document,
  setDocument,
}) {
  const handleChange = (field, value) => {
    setDocument(
      updateDay(
        document,
        day.id,
        field,
        value
      )
    );
  };

  return (
    <div className="hotel-card">

      <div className="hotel-card-header">

        <h4>
          Day {day.day}
        </h4>

        {document.itinerary.length > 1 && (
          <button
            className="remove-hotel"
            onClick={() =>
              setDocument(
                removeDay(document, day.id)
              )
            }
          >
            Remove
          </button>
        )}

      </div>

      <div className="field">

        <label>Title</label>

        <input
          value={day.title}
          onChange={(e) =>
            handleChange(
              "title",
              e.target.value
            )
          }
        />

      </div>

      <div className="field">

        <label>Description</label>

        <textarea
          rows="5"
          value={day.description}
          onChange={(e) =>
            handleChange(
              "description",
              e.target.value
            )
          }
        />

      </div>

      <div className="field">

        <label>Meals</label>

        <select
          value={day.meals}
          onChange={(e) =>
            handleChange(
              "meals",
              e.target.value
            )
          }
        >
          <option value="">
            Select Meals
          </option>

          <option value="No Meals">
            No Meals
          </option>

          <option value="Breakfast">
            Breakfast
          </option>

          <option value="Breakfast & Lunch">
            Breakfast & Lunch
          </option>

          <option value="Breakfast & Dinner">
            Breakfast & Dinner
          </option>

          <option value="Lunch">
            Lunch
          </option>

          <option value="Lunch & Dinner">
            Lunch & Dinner
          </option>

          <option value="Dinner">
            Dinner
          </option>

          <option value="Breakfast, Lunch & Dinner">
            Breakfast, Lunch & Dinner
          </option>
        </select>

      </div>

      <div className="field">

        <label>Overnight</label>

        <input
          placeholder="Example: Crowne Plaza Muscat"
          value={day.overnight}
          onChange={(e) =>
            handleChange(
              "overnight",
              e.target.value
            )
          }
        />

      </div>

      <div className="field">

        <label>Notes</label>

        <textarea
          rows="3"
          placeholder="Optional notes..."
          value={day.notes}
          onChange={(e) =>
            handleChange(
              "notes",
              e.target.value
            )
          }
        />

      </div>

    </div>
  );
}