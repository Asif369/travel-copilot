import hotels from "../../../../data/hotels";

export default function HotelSelector({
  hotel,
  document,
  setDocument,
  updateHotel,
}) {
  return (
    <div className="field">

      <label>Hotel</label>

      <select
        value={hotel.hotelId}
        onChange={(e) =>
          setDocument(
            updateHotel(
              document,
              hotel.id,
              "hotelId",
              e.target.value
            )
          )
        }
      >
        <option value="">
          Select Hotel
        </option>

        {hotels.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>
        ))}

      </select>

    </div>
  );
}