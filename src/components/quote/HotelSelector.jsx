export default function HotelSelector({
  trip,
  selectedHotel,
  setSelectedHotel,
}) {
  return (
    <select
      value={selectedHotel}
      onChange={(e) => setSelectedHotel(e.target.value)}
      style={{
        width: "350px",
        padding: "12px",
        marginBottom: "15px",
        display: "block",
      }}
    >
      <option value="">Select Hotel</option>

      {trip &&
        trip.hotels.map((hotel) => (
          <option key={hotel.name} value={hotel.name}>
            {hotel.name}
          </option>
        ))}
    </select>
  );
}