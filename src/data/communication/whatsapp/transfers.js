const transferTemplates = [
  {
    id: "transferConfirmed",
    category: "Transfers",
    title: "Airport Transfer Confirmed",
    messages: {
      English:
        "Dear {{CustomerName}}, your airport transfer in {{Destination}} has been confirmed successfully. The driver will be waiting for you at the arrival area holding a sign with your name.",
      Italian:
        "Gentile {{CustomerName}}, il suo trasferimento aeroportuale a {{Destination}} è stato confermato con successo. L'autista la attenderà nell'area arrivi con un cartello riportante il suo nome."
    }
  },

  {
    id: "transferDriverDetails",
    category: "Transfers",
    title: "Driver Details",
    messages: {
      English:
        "Dear {{CustomerName}}, your transfer driver details are now available. Driver information and contact number will be shared before your arrival.",
      Italian:
        "Gentile {{CustomerName}}, i dettagli dell'autista sono ora disponibili. Le informazioni e il numero di contatto saranno condivisi prima del suo arrivo."
    }
  },

  {
    id: "transferPickupReminder",
    category: "Transfers",
    title: "Pickup Reminder",
    messages: {
      English:
        "Hello {{CustomerName}}, this is a reminder for your scheduled pickup in {{Destination}}. Please be ready at the agreed location 10 minutes before the pickup time.",
      Italian:
        "Buongiorno {{CustomerName}}, questo è un promemoria per il suo trasferimento a {{Destination}}. La preghiamo di essere pronta/o nel punto d'incontro almeno 10 minuti prima dell'orario previsto."
    }
  },

  {
    id: "transferDelayed",
    category: "Transfers",
    title: "Driver Delayed",
    messages: {
      English:
        "Dear {{CustomerName}}, due to traffic conditions your driver may arrive a few minutes later than expected. Thank you for your patience.",
      Italian:
        "Gentile {{CustomerName}}, a causa del traffico il suo autista potrebbe arrivare con qualche minuto di ritardo. La ringraziamo per la pazienza."
    }
  },

  {
    id: "transferMissed",
    category: "Transfers",
    title: "Missed Pickup",
    messages: {
      English:
        "Dear {{CustomerName}}, we have been informed that the scheduled pickup was missed. Please let us know your current location so we can arrange the next available transfer.",
      Italian:
        "Gentile {{CustomerName}}, siamo stati informati che il trasferimento programmato non è stato effettuato. La preghiamo di comunicarci la sua posizione attuale così da organizzare un nuovo trasferimento."
    }
  },

  {
    id: "transferCompleted",
    category: "Transfers",
    title: "Transfer Completed",
    messages: {
      English:
        "Dear {{CustomerName}}, we hope your transfer in {{Destination}} was comfortable. Thank you for choosing AFAQ Travel, and we wish you a wonderful stay.",
      Italian:
        "Gentile {{CustomerName}}, speriamo che il suo trasferimento a {{Destination}} sia stato piacevole. Grazie per aver scelto AFAQ Travel e le auguriamo un eccellente soggiorno."
    }
  },

  {
    id: "transferReturn",
    category: "Transfers",
    title: "Return Transfer Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, this is a reminder regarding your return airport transfer. Please be available at the hotel lobby at the scheduled pickup time.",
      Italian:
        "Gentile {{CustomerName}}, questo è un promemoria relativo al suo trasferimento di ritorno verso l'aeroporto. La preghiamo di attendere nella hall dell'hotel all'orario stabilito."
    }
  },

  {
    id: "transferContact",
    category: "Transfers",
    title: "Emergency Contact",
    messages: {
      English:
        "Dear {{CustomerName}}, if you are unable to locate your driver upon arrival, please contact us immediately and we will assist you.",
      Italian:
        "Gentile {{CustomerName}}, se non riesce a trovare l'autista al suo arrivo, la preghiamo di contattarci immediatamente e la assisteremo."
    }
  }
];

export default transferTemplates;