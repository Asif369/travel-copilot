const followUpTemplates = [
  {
    id: "quotationFollowUp",
    category: "Follow-up",
    title: "Quotation Follow-up",
    messages: {
      English:
        "Dear {{CustomerName}}, we hope you had a chance to review the quotation we sent for {{Destination}}. Please let us know if you have any questions or if you would like to proceed with the booking.",
      Italian:
        "Gentile {{CustomerName}}, speriamo abbia avuto modo di visionare il preventivo inviato per {{Destination}}. Restiamo a disposizione per qualsiasi domanda o per procedere con la prenotazione."
    }
  },

  {
    id: "bookingDecision",
    category: "Follow-up",
    title: "Booking Decision",
    messages: {
      English:
        "Hello {{CustomerName}}, we are following up regarding your travel plans to {{Destination}}. Please let us know if you wish to confirm your booking so we can secure the current availability.",
      Italian:
        "Buongiorno {{CustomerName}}, desideriamo sapere se intende confermare il viaggio verso {{Destination}} così da poter bloccare l'attuale disponibilità."
    }
  },

  {
    id: "paymentPendingFollowUp",
    category: "Follow-up",
    title: "Pending Payment Follow-up",
    messages: {
      English:
        "Dear {{CustomerName}}, we noticed that your payment is still pending. Please let us know if you require any assistance to complete the booking.",
      Italian:
        "Gentile {{CustomerName}}, abbiamo notato che il pagamento è ancora in sospeso. Restiamo a disposizione qualora avesse bisogno di assistenza."
    }
  },

  {
    id: "documentReminder",
    category: "Follow-up",
    title: "Document Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, this is a friendly reminder to send the remaining travel documents so that we can continue processing your reservation.",
      Italian:
        "Gentile {{CustomerName}}, questo è un promemoria per l'invio dei documenti mancanti necessari a completare la prenotazione."
    }
  },

  {
    id: "travelReminder",
    category: "Follow-up",
    title: "Upcoming Travel Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, your trip to {{Destination}} is approaching. Please ensure that all your travel documents are ready. We wish you a pleasant journey.",
      Italian:
        "Gentile {{CustomerName}}, il suo viaggio verso {{Destination}} si avvicina. Verifichi di avere tutti i documenti pronti. Le auguriamo un buon viaggio."
    }
  },

  {
    id: "feedbackRequest",
    category: "Follow-up",
    title: "Feedback Request",
    messages: {
      English:
        "Dear {{CustomerName}}, we hope you enjoyed your trip. We would greatly appreciate your feedback about your travel experience with AFAQ Travel.",
      Italian:
        "Gentile {{CustomerName}}, speriamo che il suo viaggio sia stato piacevole. Saremo lieti di ricevere un suo feedback sull'esperienza con AFAQ Travel."
    }
  },

  {
    id: "futureTravel",
    category: "Follow-up",
    title: "Future Travel Offer",
    messages: {
      English:
        "Dear {{CustomerName}}, thank you for travelling with us. We'd be delighted to assist you with your next holiday whenever you're ready.",
      Italian:
        "Gentile {{CustomerName}}, grazie per aver viaggiato con noi. Saremo felici di assisterla nella pianificazione della sua prossima vacanza."
    }
  },

  {
    id: "noResponse",
    category: "Follow-up",
    title: "No Response Follow-up",
    messages: {
      English:
        "Dear {{CustomerName}}, we just wanted to check if you had the opportunity to review our previous message. Please let us know if we can help in any way.",
      Italian:
        "Gentile {{CustomerName}}, desideriamo sapere se ha avuto modo di leggere il nostro precedente messaggio. Restiamo a disposizione per qualsiasi chiarimento."
    }
  }
];

export default followUpTemplates;