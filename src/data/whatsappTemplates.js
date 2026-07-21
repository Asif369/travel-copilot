const whatsappTemplates = [
  {
    id: "firstInquiry",
    title: "First Inquiry",
    messages: {
      English:
        "Hello {{CustomerName}}, thank you for contacting AFAQ Travel. We are pleased to assist you with your trip to {{Destination}}. Kindly let us know your preferred travel dates and number of travelers so that we can prepare the best proposal for you.",
      Italian:
        "Ciao {{CustomerName}}, grazie per aver contattato AFAQ Travel. Saremo lieti di aiutarla ad organizzare il suo viaggio a {{Destination}}. Ci comunichi le date di viaggio e il numero dei partecipanti per preparare la migliore proposta."
    }
  },

  {
    id: "sendQuotation",
    title: "Send Quotation",
    messages: {
      English:
        "Hello {{CustomerName}}, please find your quotation for {{Destination}} attached. If you wish to make any changes, we will be happy to assist you.",
      Italian:
        "Ciao {{CustomerName}}, in allegato trova il preventivo per il suo viaggio a {{Destination}}. Se desidera apportare modifiche saremo lieti di assisterla."
    }
  },

  {
    id: "bookingConfirmation",
    title: "Booking Confirmation",
    messages: {
      English:
        "Dear {{CustomerName}}, we are pleased to confirm your booking for {{Destination}}. Thank you for choosing AFAQ Travel.",
      Italian:
        "Gentile {{CustomerName}}, siamo lieti di confermare la sua prenotazione per {{Destination}}. Grazie per aver scelto AFAQ Travel."
    }
  }
];

export default whatsappTemplates;