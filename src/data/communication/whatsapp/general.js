const generalTemplates = [
  {
    id: "firstInquiry",
    category: "General",
    title: "First Inquiry",
    messages: {
      English:
        "Hello {{CustomerName}}, thank you for contacting AFAQ Travel. We are delighted to assist you with your trip to {{Destination}}. Please let us know your preferred travel dates and the number of travelers so we can prepare the best itinerary for you.",

      Italian:
        "Buongiorno {{CustomerName}}, grazie per aver contattato AFAQ Travel. Saremo lieti di assisterla nell'organizzazione del suo viaggio a {{Destination}}. Ci comunichi le date preferite e il numero dei partecipanti per preparare la migliore proposta."
    }
  },

  {
    id: "thankYou",
    category: "General",
    title: "Thank You",

    messages: {
      English:
        "Thank you very much for choosing AFAQ Travel. We truly appreciate your trust and remain at your disposal for any further assistance.",

      Italian:
        "La ringraziamo per aver scelto AFAQ Travel. Restiamo a sua completa disposizione per qualsiasi ulteriore assistenza."
    }
  },

  {
    id: "followUp",
    category: "General",
    title: "Follow Up",

    messages: {
      English:
        "Hello {{CustomerName}}, we would like to follow up regarding your trip to {{Destination}}. Please let us know if you require any additional information or modifications.",

      Italian:
        "Buongiorno {{CustomerName}}, desideriamo avere un aggiornamento riguardo al suo viaggio a {{Destination}}. Restiamo a disposizione per qualsiasi modifica o informazione aggiuntiva."
    }
  },

  {
    id: "welcome",
    category: "General",
    title: "Welcome Message",

    messages: {
      English:
        "Welcome to AFAQ Travel! We are excited to help you create unforgettable travel experiences.",

      Italian:
        "Benvenuto in AFAQ Travel! Saremo felici di aiutarla a creare un'esperienza di viaggio indimenticabile."
    }
  },

  {
    id: "goodMorning",
    category: "General",
    title: "Good Morning Greeting",

    messages: {
      English:
        "Good morning {{CustomerName}}. Thank you for contacting AFAQ Travel. How may we assist you today?",

      Italian:
        "Buongiorno {{CustomerName}}. Grazie per aver contattato AFAQ Travel. Come possiamo aiutarla oggi?"
    }
  }
];

export default generalTemplates;