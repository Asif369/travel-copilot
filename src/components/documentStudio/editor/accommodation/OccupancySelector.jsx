export default function OccupancySelector({
  hotel,
  document,
  setDocument,
  updateHotel,
}) {
  const occupancies = [
    "Single",
    "Double",
    "Triple",
    "Quad",
  ];

  return (
    <div className="field">

      <label>Occupancy</label>

      <select
        value={hotel.occupancy}
        onChange={(e) =>
          setDocument(
            updateHotel(
              document,
              hotel.id,
              "occupancy",
              e.target.value
            )
          )
        }
      >
        {occupancies.map((item) => (
          <option
            key={item}
            value={item}
          >
            {item}
          </option>
        ))}
      </select>

    </div>
  );
}