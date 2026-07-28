import destinations from "../../data/v2/destinations";

export default function DestinationSelector({
  selectedDestination,
  onChange,
}) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
      }}
    >
      <h3>Select Destination</h3>

      <select
        value={selectedDestination}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          marginTop: "10px",
        }}
      >
        <option value="">
          Choose Destination
        </option>

        {destinations.map((destination) => (
          <option
            key={destination.id}
            value={destination.name}
          >
            {destination.name}
          </option>
        ))}
      </select>
    </div>
  );
}