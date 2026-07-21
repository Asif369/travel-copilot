export default function MealPlanSelector({
  trip,
  selectedMealPlan,
  setSelectedMealPlan,
}) {
  return (
    <select
      value={selectedMealPlan}
      onChange={(e) => setSelectedMealPlan(e.target.value)}
      style={{
        width: "350px",
        padding: "12px",
        marginBottom: "25px",
        display: "block",
      }}
    >
      <option value="">Select Meal Plan</option>

      {trip &&
        trip.mealPlans.map((plan) => (
          <option key={plan.type} value={plan.type}>
            {plan.type}
          </option>
        ))}
    </select>
  );
}