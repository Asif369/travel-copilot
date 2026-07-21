const FAVORITES_KEY = "favorites";
const RECENTS_KEY = "recentTemplates";

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
}

export function saveFavorites(favorites) {
  localStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(favorites)
  );
}

export function toggleFavorite(id) {
  const favorites = getFavorites();

  if (favorites.includes(id)) {
    saveFavorites(
      favorites.filter((item) => item !== id)
    );
  } else {
    favorites.push(id);
    saveFavorites(favorites);
  }

  return getFavorites();
}

export function getRecentTemplates() {
  return JSON.parse(
    localStorage.getItem(RECENTS_KEY) || "[]"
  );
}

export function addRecentTemplate(id) {
  let recent = getRecentTemplates();

  recent = recent.filter((item) => item !== id);

  recent.unshift(id);

  recent = recent.slice(0, 10);

  localStorage.setItem(
    RECENTS_KEY,
    JSON.stringify(recent)
  );

  return recent;
}