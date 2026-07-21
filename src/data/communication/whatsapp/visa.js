const visaTemplates = [
  {
    id: "visaDocumentsRequest",
    category: "Visa",
    title: "Visa Documents Request",
    messages: {
      English:
        "Dear {{CustomerName}}, to begin your visa application for {{Destination}}, kindly send us a clear copy of your passport, passport-size photograph, and any other required documents at your earliest convenience.",
      Italian:
        "Gentile {{CustomerName}}, per avviare la procedura del visto per {{Destination}}, la preghiamo di inviarci una copia chiara del passaporto, una fototessera e tutti gli altri documenti richiesti."
    }
  },

  {
    id: "visaDocumentsReceived",
    category: "Visa",
    title: "Documents Received",
    messages: {
      English:
        "Thank you, {{CustomerName}}. We have successfully received your visa documents and have started processing your application.",
      Italian:
        "Grazie {{CustomerName}}. Abbiamo ricevuto correttamente i documenti per il visto e abbiamo avviato la procedura."
    }
  },

  {
    id: "visaAdditionalDocuments",
    category: "Visa",
    title: "Additional Documents Required",
    messages: {
      English:
        "Dear {{CustomerName}}, additional documents are required to continue your visa application for {{Destination}}. Kindly send them at your earliest convenience.",
      Italian:
        "Gentile {{CustomerName}}, sono necessari ulteriori documenti per proseguire con la richiesta del visto per {{Destination}}. La preghiamo di inviarli il prima possibile."
    }
  },

  {
    id: "visaProcessing",
    category: "Visa",
    title: "Visa Under Processing",
    messages: {
      English:
        "Dear {{CustomerName}}, your visa application has been submitted successfully and is currently under processing. We will keep you updated on any progress.",
      Italian:
        "Gentile {{CustomerName}}, la sua richiesta di visto è stata presentata con successo ed è attualmente in fase di elaborazione. La terremo aggiornata su ogni sviluppo."
    }
  },

  {
    id: "visaApproved",
    category: "Visa",
    title: "Visa Approved",
    messages: {
      English:
        "Congratulations {{CustomerName}}! Your visa for {{Destination}} has been approved. We will send your visa copy shortly.",
      Italian:
        "Congratulazioni {{CustomerName}}! Il suo visto per {{Destination}} è stato approvato. Riceverà a breve la copia del visto."
    }
  },

  {
    id: "visaRejected",
    category: "Visa",
    title: "Visa Not Approved",
    messages: {
      English:
        "Dear {{CustomerName}}, unfortunately your visa application has not been approved. Please contact us so we can discuss the available options.",
      Italian:
        "Gentile {{CustomerName}}, purtroppo la sua richiesta di visto non è stata approvata. La invitiamo a contattarci per valutare le possibili soluzioni."
    }
  },

  {
    id: "passportExpiry",
    category: "Visa",
    title: "Passport Expiry Reminder",
    messages: {
      English:
        "Dear {{CustomerName}}, we noticed that your passport may not meet the required validity period for travel to {{Destination}}. Please verify its expiry date before proceeding.",
      Italian:
        "Gentile {{CustomerName}}, abbiamo notato che il suo passaporto potrebbe non avere la validità richiesta per il viaggio verso {{Destination}}. La preghiamo di verificarne la data di scadenza."
    }
  },

  {
    id: "visaIssued",
    category: "Visa",
    title: "Visa Copy Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, attached is your approved visa for {{Destination}}. Please review the details carefully and keep a printed and digital copy while travelling.",
      Italian:
        "Gentile {{CustomerName}}, in allegato trova il visto approvato per {{Destination}}. La invitiamo a verificare attentamente tutti i dati e a conservarne una copia cartacea e digitale."
    }
  },

  {
    id: "travelInsurance",
    category: "Visa",
    title: "Travel Insurance Required",
    messages: {
      English:
        "Dear {{CustomerName}}, travel insurance is required for your visa application. Please send us your insurance policy or let us know if you would like us to arrange one.",
      Italian:
        "Gentile {{CustomerName}}, l'assicurazione di viaggio è necessaria per la richiesta del visto. La preghiamo di inviarci la polizza oppure di comunicarci se desidera che la organizziamo noi."
    }
  },

  {
    id: "visaCompleted",
    category: "Visa",
    title: "Visa Process Completed",
    messages: {
      English:
        "Dear {{CustomerName}}, your visa process has been completed successfully. We wish you a pleasant journey and thank you for choosing AFAQ Travel.",
      Italian:
        "Gentile {{CustomerName}}, la procedura del visto è stata completata con successo. Le auguriamo un piacevole viaggio e la ringraziamo per aver scelto AFAQ Travel."
    }
  }
];

export default visaTemplates;