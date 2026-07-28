# TravelOS Coding Standards

## Naming

camelCase for variables

PascalCase for React Components

kebab-case for IDs

## IDs

Every entity must have a unique string ID.

Example:

"centara-muscat"

"airport-transfer"

"nizwa-fort"

Never use array indexes.

Never use random IDs.

IDs must remain stable forever.

---

Every relationship uses IDs.

Never duplicate objects.

---

Business logic belongs inside engines.

Never inside React components.

---

Never hardcode prices.

Always read from catalogs.

---

Never duplicate suppliers.

Always use supplierId.

---

Never duplicate destinations.

Always use destinationId.

---

Every master file exports one array.

Default export only.