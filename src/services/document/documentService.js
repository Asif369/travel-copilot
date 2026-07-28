export function updateDocument(document, path, value) {
  return {
    ...document,
    [path]: {
      ...document[path],
      ...value,
    },
  };
}

// ==========================
// ACCOMMODATION
// ==========================

export function addHotel(document) {
  return {
    ...document,

    accommodation: [
      ...document.accommodation,

      {
        id: Date.now(),

        hotelId: "",

        hotelName: "",

        city: "",

        checkIn: "",

        checkOut: "",

        board: "",

        roomType: "",

        occupancy: "Double",

        rooms: 1,

        adults: 2,

        children: 0,

        infants: 0,

        nights: 1,

        rateId: "",

        remarks: "",
      },
    ],
  };
}

export function removeHotel(document, id) {
  return {
    ...document,

    accommodation: document.accommodation.filter(
      (hotel) => hotel.id !== id
    ),
  };
}

export function updateHotel(document, id, field, value) {
  return {
    ...document,

    accommodation: document.accommodation.map((hotel) =>
      hotel.id === id
        ? {
            ...hotel,
            [field]: value,
          }
        : hotel
    ),
  };
}

// ==========================
// ITINERARY
// ==========================

export function addDay(document) {
  const nextDay = document.itinerary.length + 1;

  return {
    ...document,

    itinerary: [
      ...document.itinerary,

      {
        id: Date.now(),

        day: nextDay,

        title: "",

        description: "",

        meals: "",

        overnight: "",

        notes: "",
      },
    ],
  };
}

export function removeDay(document, id) {
  const itinerary = document.itinerary
    .filter((day) => day.id !== id)
    .map((day, index) => ({
      ...day,
      day: index + 1,
    }));

  return {
    ...document,
    itinerary,
  };
}

export function updateDay(document, id, field, value) {
  return {
    ...document,

    itinerary: document.itinerary.map((day) =>
      day.id === id
        ? {
            ...day,
            [field]: value,
          }
        : day
    ),
  };
}

// ==========================
// INCLUSIONS
// ==========================

export function addInclusion(document) {
  return {
    ...document,

    inclusions: [
      ...document.inclusions,

      {
        id: Date.now(),
        text: "",
      },
    ],
  };
}

export function removeInclusion(document, id) {
  return {
    ...document,

    inclusions: document.inclusions.filter(
      (item) => item.id !== id
    ),
  };
}

export function updateInclusion(
  document,
  id,
  value
) {
  return {
    ...document,

    inclusions: document.inclusions.map((item) =>
      item.id === id
        ? {
            ...item,
            text: value,
          }
        : item
    ),
  };
}

// ==========================
// EXCLUSIONS
// ==========================

export function addExclusion(document) {
  return {
    ...document,

    exclusions: [
      ...document.exclusions,

      {
        id: Date.now(),
        text: "",
      },
    ],
  };
}

export function removeExclusion(document, id) {
  return {
    ...document,

    exclusions: document.exclusions.filter(
      (item) => item.id !== id
    ),
  };
}

export function updateExclusion(document, id, value) {
  return {
    ...document,

    exclusions: document.exclusions.map((item) =>
      item.id === id
        ? {
            ...item,
            text: value,
          }
        : item
    ),
  };
}

// ==========================
// IMPORTANT NOTES
// ==========================

export function addImportantNote(document) {
  return {
    ...document,

    importantNotes: [
      ...document.importantNotes,

      {
        id: Date.now(),
        text: "",
      },
    ],
  };
}

export function removeImportantNote(document, id) {
  return {
    ...document,

    importantNotes: document.importantNotes.filter(
      (note) => note.id !== id
    ),
  };
}

export function updateImportantNote(
  document,
  id,
  value
) {
  return {
    ...document,

    importantNotes: document.importantNotes.map((note) =>
      note.id === id
        ? {
            ...note,
            text: value,
          }
        : note
    ),
  };
}
// ==========================
// TERMS & CONDITIONS
// ==========================

export function addTerm(document) {
  return {
    ...document,

    termsAndConditions: [
      ...document.termsAndConditions,

      {
        id: Date.now(),
        text: "",
      },
    ],
  };
}

export function removeTerm(document, id) {
  return {
    ...document,

    termsAndConditions: document.termsAndConditions.filter(
      (term) => term.id !== id
    ),
  };
}

export function updateTerm(document, id, value) {
  return {
    ...document,

    termsAndConditions: document.termsAndConditions.map((term) =>
      term.id === id
        ? {
            ...term,
            text: value,
          }
        : term
    ),
  };
}