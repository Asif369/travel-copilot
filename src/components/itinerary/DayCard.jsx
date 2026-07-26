import "./DayCard.css";

export default function DayCard({
  day,
}) {
  return (
    <div className="day-card">

      <h3>
        Day {day.day}
      </h3>

      <h4>
        {day.title}
      </h4>

      <p>
        {day.description}
      </p>

    </div>
  );
}