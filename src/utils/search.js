export function searchItems(items, searchText, field = "name") {

  return items.filter(item =>
    item[field]
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

}