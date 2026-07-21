const flightTemplates = [
  {
    id: "flightConfirmed",
    category: "Flights",
    title: "Flight Confirmed",
    messages: {
      English:
        "Dear {{CustomerName}}, your flight to {{Destination}} has been successfully confirmed. Your e-ticket will be shared shortly. Please review all details carefully.",
      Italian:
        "Gentile {{CustomerName}}, il suo volo per {{Destination}} è stato confermato con successo. Il biglietto elettronico sarà inviato a breve. La preghiamo di verificare attentamente tutti i dettagli."
    }
  },

  {
    id: "flightScheduleChange",
    category: "Flights",
    title: "Flight Schedule Changed",
    messages: {
      English:
        "Dear {{CustomerName}}, the airline has updated your flight schedule to {{Destination}}. Please review the new timings and let us know if you need any assistance.",
      Italian:
        "Gentile {{CustomerName}}, la compagnia aerea ha modificato l'orario del suo volo per {{Destination}}. La invitiamo a verificare i nuovi orari e a contattarci per qualsiasi assistenza."
    }
  },

  {
    id: "flightTicketSent",
    category: "Flights",
    title: "E-ticket Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, your electronic ticket for {{Destination}} is attached. Please keep a copy with you during your journey.",
      Italian:
        "Gentile {{CustomerName}}, il suo biglietto elettronico per {{Destination}} è in allegato. La invitiamo a conservarne una copia durante il viaggio."
    }
  },

  {
    id: "flightCheckInReminder",
    category: "Flights",
    title: "Online Check-in Reminder",
    messages: {
      English:
        "Hello {{CustomerName}}, online check-in for your flight to {{Destination}} is now available. We recommend completing it as soon as possible.",
      Italian:
        "Buongiorno {{CustomerName}}, il check-in online per il suo volo verso {{Destination}} è ora disponibile. Le consigliamo di effettuarlo il prima possibile."
    }
  },

  {
    id: "flightDelayed",
    category: "Flights",
    title: "Flight Delayed",
    messages: {
      English:
        "Dear {{CustomerName}}, we have been informed that your flight to {{Destination}} has been delayed. We will continue to monitor the situation and keep you updated.",
      Italian:
        "Gentile {{CustomerName}}, siamo stati informati che il suo volo per {{Destination}} ha subito un ritardo. Continueremo a monitorare la situazione e la terremo aggiornata."
    }
  },

  {
    id: "flightCancelled",
    category: "Flights",
    title: "Flight Cancelled",
    messages: {
      English:
        "Dear {{CustomerName}}, unfortunately your flight to {{Destination}} has been cancelled by the airline. We are already working on the best available alternatives.",
      Italian:
        "Gentile {{CustomerName}}, purtroppo il suo volo per {{Destination}} è stato cancellato dalla compagnia aerea. Stiamo già lavorando per trovare la migliore soluzione alternativa."
    }
  },

  {
    id: "baggageInformation",
    category: "Flights",
    title: "Baggage Information",
    messages: {
      English:
        "Dear {{CustomerName}}, please check your baggage allowance before traveling to {{Destination}}. Contact us if you need additional baggage.",
      Italian:
        "Gentile {{CustomerName}}, la preghiamo di verificare la franchigia bagaglio prima del viaggio verso {{Destination}}. Ci contatti se necessita di bagagli aggiuntivi."
    }
  },

  {
    id: "boardingReminder",
    category: "Flights",
    title: "Boarding Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, we recommend arriving at the airport at least three hours before departure for your flight to {{Destination}}.",
      Italian:
        "Gentile {{CustomerName}}, le consigliamo di arrivare in aeroporto almeno tre ore prima della partenza del suo volo per {{Destination}}."
    }
  }
];

export default flightTemplates;