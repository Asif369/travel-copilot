import DayCard from "../itinerary/DayCard";

export default function ItinerarySection({
  document,
}) {
  return (
    <section className="quotation-section">

      <h2>
        ITINERARY
      </h2>

      {document.itinerary.map((day) => (
        <DayCard
          key={day.id || day.day}
          day={day}
        />
      ))}

    </section>
  );
}