const bookingTemplates = [
  {
    id: "bookingConfirmed",
    category: "Booking",
    title: "Booking Confirmed",
    messages: {
      English:
        "Dear {{CustomerName}}, we are pleased to confirm your booking for {{Destination}}. Your reservation has been successfully processed. We will shortly send your hotel vouchers, itinerary, and all travel documents. Thank you for choosing AFAQ Travel.",

      Italian:
        "Gentile {{CustomerName}}, siamo lieti di confermare la sua prenotazione per {{Destination}}. La prenotazione è stata elaborata con successo. A breve riceverà voucher alberghieri, itinerario e tutti i documenti di viaggio. Grazie per aver scelto AFAQ Travel."
    }
  },

  {
    id: "bookingPending",
    category: "Booking",
    title: "Booking Pending",

    messages: {
      English:
        "Hello {{CustomerName}}, your booking request for {{Destination}} has been received and is currently being processed. We will update you as soon as all services are confirmed.",

      Italian:
        "Buongiorno {{CustomerName}}, la sua richiesta di prenotazione per {{Destination}} è stata ricevuta ed è in fase di elaborazione. La informeremo non appena tutti i servizi saranno confermati."
    }
  },

  {
    id: "bookingDocuments",
    category: "Booking",
    title: "Travel Documents",

    messages: {
      English:
        "Dear {{CustomerName}}, attached are your travel documents for {{Destination}}. Please review them carefully and let us know if you notice any discrepancies.",

      Italian:
        "Gentile {{CustomerName}}, in allegato trova i documenti di viaggio relativi a {{Destination}}. La preghiamo di verificarli attentamente e comunicarci eventuali discrepanze."
    }
  },

  {
    id: "bookingReconfirmed",
    category: "Booking",
    title: "Booking Reconfirmed",

    messages: {
      English:
        "Hello {{CustomerName}}, we are pleased to inform you that your booking for {{Destination}} has been reconfirmed. Everything is ready for your upcoming journey.",

      Italian:
        "Buongiorno {{CustomerName}}, siamo lieti di informarla che la sua prenotazione per {{Destination}} è stata riconfermata. Tutto è pronto per il suo prossimo viaggio."
    }
  },

  {
    id: "bookingReminder",
    category: "Booking",
    title: "Travel Reminder",

    messages: {
      English:
        "Dear {{CustomerName}}, your trip to {{Destination}} is approaching. Please make sure that all your travel documents are ready. We wish you a pleasant journey.",

      Italian:
        "Gentile {{CustomerName}}, il suo viaggio verso {{Destination}} si avvicina. La invitiamo a verificare di avere tutti i documenti di viaggio pronti. Le auguriamo un piacevole viaggio."
    }
  }
];

export default bookingTemplates;