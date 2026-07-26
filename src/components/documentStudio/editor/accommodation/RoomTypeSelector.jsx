import hotels from "../../../../data/hotels";

export default function RoomTypeSelector({
  hotel,
  document,
  setDocument,
  updateHotel,
}) {
  const selectedHotel = hotels.find(
    (item) => item.id === hotel.hotelId
  );

  const roomTypes = selectedHotel?.roomTypes || [];

  return (
    <div className="field">

      <label>Room Type</label>

      <select
        value={hotel.roomType}
        onChange={(e) =>
          setDocument(
            updateHotel(
              document,
              hotel.id,
              "roomType",
              e.target.value
            )
          )
        }
      >
        <option value="">
          Select Room Type
        </option>

        {roomTypes.map((roomType) => (
          <option
            key={roomType}
            value={roomType}
          >
            {roomType}
          </option>
        ))}

      </select>

    </div>
  );
}