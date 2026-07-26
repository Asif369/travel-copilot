export default function EditableListItem({
  item,
  label = "Item",
  placeholder = "",
  onChange,
  onRemove,
}) {
  return (
    <div className="hotel-card">

      <div className="hotel-card-header">

        <h4>{label}</h4>

        <button
          className="remove-hotel"
          onClick={onRemove}
        >
          Remove
        </button>

      </div>

      <div className="field">

        <label>{label}</label>

        <input
          value={item.text}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(e.target.value)
          }
        />

      </div>

    </div>
  );
}