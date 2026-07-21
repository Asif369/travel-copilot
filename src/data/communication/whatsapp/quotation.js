const quotationTemplates = [
  {
    id: "quotationSent",
    category: "Quotation",
    title: "Quotation Sent",
    messages: {
      English:
        "Hello {{CustomerName}}, thank you for your interest in travelling with AFAQ Travel. Please find your quotation for {{Destination}} attached. Kindly review it and let us know if you would like any changes. We will be happy to customize your itinerary.",

      Italian:
        "Buongiorno {{CustomerName}}, grazie per l'interesse dimostrato verso AFAQ Travel. In allegato trova il preventivo per il suo viaggio a {{Destination}}. Lo esamini e ci faccia sapere se desidera apportare modifiche. Saremo lieti di personalizzare il suo itinerario."
    }
  },

  {
    id: "quotationReminder",
    category: "Quotation",
    title: "Quotation Follow-up",

    messages: {
      English:
        "Hello {{CustomerName}}, we hope you had time to review the quotation we sent for {{Destination}}. Please let us know if you have any questions or if you would like us to adjust the itinerary.",

      Italian:
        "Buongiorno {{CustomerName}}, speriamo abbia avuto modo di visionare il preventivo inviato per {{Destination}}. Restiamo a disposizione per qualsiasi chiarimento o eventuale modifica dell'itinerario."
    }
  },

  {
    id: "quotationExpired",
    category: "Quotation",
    title: "Quotation Validity",

    messages: {
      English:
        "Dear {{CustomerName}}, kindly note that the quotation for {{Destination}} is valid for a limited period due to possible changes in hotel and flight availability. We recommend confirming your booking at your earliest convenience.",

      Italian:
        "Gentile {{CustomerName}}, desideriamo informarla che il preventivo per {{Destination}} ha una validità limitata a causa della disponibilità di hotel e voli. Le consigliamo di confermare la prenotazione il prima possibile."
    }
  }
];

export default quotationTemplates;