import hotels from "../../../../data/hotels";

export default function MealPlanSelector({
  hotel,
  document,
  setDocument,
  updateHotel,
}) {
  const selectedHotel = hotels.find(
    (item) => item.id === hotel.hotelId
  );

  const mealPlans = selectedHotel?.meals || [];

  return (
    <div className="field">

      <label>Meal Plan</label>

      <select
        value={hotel.board}
        onChange={(e) =>
          setDocument(
            updateHotel(
              document,
              hotel.id,
              "board",
              e.target.value
            )
          )
        }
      >
        <option value="">
          Select Meal Plan
        </option>

        {mealPlans.map((meal) => (
          <option
            key={meal}
            value={meal}
          >
            {meal}
          </option>
        ))}

      </select>

    </div>
  );
}