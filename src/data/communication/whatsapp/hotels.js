const hotelTemplates = [
  {
    id: "hotelConfirmed",
    category: "Hotels",
    title: "Hotel Confirmed",
    messages: {
      English:
        "Dear {{CustomerName}}, we are pleased to confirm your hotel reservation in {{Destination}}. Your accommodation has been successfully secured. Hotel details and vouchers will be shared shortly.",

      Italian:
        "Gentile {{CustomerName}}, siamo lieti di confermare la sua prenotazione alberghiera a {{Destination}}. La sistemazione è stata confermata con successo. A breve riceverà i dettagli dell'hotel e i voucher."
    }
  },

  {
    id: "hotelPending",
    category: "Hotels",
    title: "Hotel Pending Confirmation",
    messages: {
      English:
        "Hello {{CustomerName}}, we are currently waiting for the hotel confirmation for your stay in {{Destination}}. We will update you as soon as we receive the final confirmation.",

      Italian:
        "Buongiorno {{CustomerName}}, siamo in attesa della conferma dell'hotel per il suo soggiorno a {{Destination}}. La informeremo non appena riceveremo la conferma definitiva."
    }
  },

  {
    id: "hotelUpgrade",
    category: "Hotels",
    title: "Room Upgrade Available",
    messages: {
      English:
        "Dear {{CustomerName}}, we are pleased to inform you that a room upgrade is available for your stay in {{Destination}}. Please let us know if you would like to receive more information.",

      Italian:
        "Gentile {{CustomerName}}, siamo lieti di informarla che è disponibile un upgrade della camera per il suo soggiorno a {{Destination}}. Ci contatti se desidera maggiori informazioni."
    }
  },

  {
    id: "hotelUnavailable",
    category: "Hotels",
    title: "Hotel Unavailable",
    messages: {
      English:
        "Unfortunately, the selected hotel in {{Destination}} is no longer available for your travel dates. We would be happy to suggest similar alternatives.",

      Italian:
        "Purtroppo l'hotel selezionato a {{Destination}} non è più disponibile per le date richieste. Saremo lieti di proporle strutture alternative."
    }
  },

  {
    id: "hotelVoucher",
    category: "Hotels",
    title: "Hotel Voucher Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, your hotel voucher has been issued successfully. Please keep a copy with you during your trip to {{Destination}}.",

      Italian:
        "Gentile {{CustomerName}}, il voucher dell'hotel è stato emesso con successo. La invitiamo a conservarne una copia durante il suo viaggio a {{Destination}}."
    }
  },

  {
    id: "lateCheckIn",
    category: "Hotels",
    title: "Late Check-in Notification",
    messages: {
      English:
        "Dear {{CustomerName}}, if you expect to arrive late at the hotel in {{Destination}}, please let us know so we can notify the property.",

      Italian:
        "Gentile {{CustomerName}}, se prevede di arrivare tardi all'hotel a {{Destination}}, la preghiamo di informarci così da poter avvisare la struttura."
    }
  },

  {
    id: "specialRequest",
    category: "Hotels",
    title: "Special Hotel Request",
    messages: {
      English:
        "We have forwarded your special request to the hotel in {{Destination}}. While it cannot be guaranteed, the hotel will do its best to accommodate your request.",

      Italian:
        "Abbiamo inoltrato la sua richiesta speciale all'hotel a {{Destination}}. Sebbene non possa essere garantita, la struttura farà del suo meglio per soddisfarla."
    }
  },

  {
    id: "checkInReminder",
    category: "Hotels",
    title: "Hotel Check-in Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, this is a reminder to carry your passport and hotel voucher for check-in at your accommodation in {{Destination}}.",

      Italian:
        "Gentile {{CustomerName}}, le ricordiamo di portare con sé il passaporto e il voucher dell'hotel per il check-in presso la struttura a {{Destination}}."
    }
  }
];

export default hotelTemplates;