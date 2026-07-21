export default function ItinerarySelector({
  itineraries,
  selectedTrip,
  setSelectedTrip,
}) {
  return (
    <select
      value={selectedTrip}
      onChange={(e) => setSelectedTrip(e.target.value)}
      style={{
        width: "350px",
        padding: "12px",
        marginBottom: "15px",
        display: "block",
      }}
    >
      <option value="">Select Itinerary</option>

      {itineraries.map((trip) => (
        <option key={trip.id} value={trip.id}>
          {trip.title}
        </option>
      ))}
    </select>
  );
}