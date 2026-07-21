const excursionTemplates = [
  {
    id: "excursionAvailability",
    category: "Excursions",
    title: "Excursion Availability",
    messages: {
      English:
        "Dear {{CustomerName}}, thank you for your interest in our excursions in {{Destination}}. We are checking availability and will get back to you shortly.",
      Italian:
        "Gentile {{CustomerName}}, grazie per il suo interesse nelle nostre escursioni a {{Destination}}. Stiamo verificando la disponibilità e la contatteremo al più presto."
    }
  },

  {
    id: "excursionConfirmed",
    category: "Excursions",
    title: "Excursion Confirmed",
    messages: {
      English:
        "Dear {{CustomerName}}, your excursion in {{Destination}} has been successfully confirmed. We will send the meeting point and schedule shortly.",
      Italian:
        "Gentile {{CustomerName}}, la sua escursione a {{Destination}} è stata confermata con successo. A breve riceverà il punto di incontro e il programma."
    }
  },

  {
    id: "excursionVoucher",
    category: "Excursions",
    title: "Excursion Voucher",
    messages: {
      English:
        "Dear {{CustomerName}}, attached is your excursion voucher. Kindly present it to the guide on the day of the tour.",
      Italian:
        "Gentile {{CustomerName}}, in allegato trova il voucher dell'escursione. La preghiamo di mostrarlo alla guida il giorno del tour."
    }
  },

  {
    id: "meetingPoint",
    category: "Excursions",
    title: "Meeting Point",
    messages: {
      English:
        "Dear {{CustomerName}}, your meeting point for the excursion is {{Destination}}. Please arrive at least 15 minutes before departure.",
      Italian:
        "Gentile {{CustomerName}}, il punto di incontro per l'escursione è {{Destination}}. La preghiamo di arrivare almeno 15 minuti prima della partenza."
    }
  },

  {
    id: "pickupIncluded",
    category: "Excursions",
    title: "Pickup Included",
    messages: {
      English:
        "Good news! Hotel pickup is included in your excursion. Pickup details will be shared one day before the activity.",
      Italian:
        "Ottime notizie! Il trasferimento dall'hotel è incluso nella sua escursione. I dettagli saranno comunicati il giorno precedente."
    }
  },

  {
    id: "whatToBring",
    category: "Excursions",
    title: "What to Bring",
    messages: {
      English:
        "For your excursion, we recommend bringing comfortable clothing, sunscreen, sunglasses, water, and your passport or ID if required.",
      Italian:
        "Per l'escursione consigliamo di portare abbigliamento comodo, crema solare, occhiali da sole, acqua e il passaporto o documento d'identità se richiesto."
    }
  },

  {
    id: "excursionReminder",
    category: "Excursions",
    title: "Excursion Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, this is a friendly reminder about your excursion tomorrow. Please be ready on time and enjoy your experience.",
      Italian:
        "Gentile {{CustomerName}}, questo è un promemoria per la sua escursione di domani. La preghiamo di essere puntuale e le auguriamo una splendida esperienza."
    }
  },

  {
    id: "excursionCancelled",
    category: "Excursions",
    title: "Excursion Cancelled",
    messages: {
      English:
        "Dear {{CustomerName}}, unfortunately your excursion has been cancelled due to operational reasons. We sincerely apologize and will offer an alternative or refund.",
      Italian:
        "Gentile {{CustomerName}}, purtroppo l'escursione è stata annullata per motivi operativi. Ci scusiamo sinceramente e le proporremo un'alternativa o un rimborso."
    }
  }
];

export default excursionTemplates;