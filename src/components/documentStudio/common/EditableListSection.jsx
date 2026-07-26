import EditableListItem from "./EditableListItem";

export default function EditableListSection({
  title,
  items,
  label,
  placeholder,
  addButtonText,

  onAdd,
  onRemove,
  onChange,
}) {
  return (
    <div className="editor-section">

      <div className="section-title">
        {title}
      </div>

      {items.map((item) => (
        <EditableListItem
          key={item.id}
          item={item}
          label={label}
          placeholder={placeholder}
          onRemove={() => onRemove(item.id)}
          onChange={(value) =>
            onChange(item.id, value)
          }
        />
      ))}

      <button
        className="add-button"
        onClick={onAdd}
      >
        {addButtonText}
      </button>

    </div>
  );
}