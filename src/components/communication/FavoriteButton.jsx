export default function FavoriteButton({
  template,
  favorites,
  onToggle,
}) {
  return (
    <button
      disabled={!template}
      onClick={onToggle}
      style={{
        marginBottom: 20,
      }}
    >
      {favorites.includes(template)
        ? "⭐ Remove Favorite"
        : "☆ Add Favorite"}
    </button>
  );
}