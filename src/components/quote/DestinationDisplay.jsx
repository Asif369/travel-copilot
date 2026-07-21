export default function DestinationDisplay({ trip }) {
  return (
    <input
      value={trip ? trip.destination : ""}
      readOnly
      placeholder="Destination"
      style={{
        width: "350px",
        padding: "12px",
        marginBottom: "15px",
        display: "block",
      }}
    />
  );
}