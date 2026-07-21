const complaintTemplates = [
  {
    id: "complaintAcknowledged",
    category: "Complaints",
    title: "Complaint Acknowledged",
    messages: {
      English:
        "Dear {{CustomerName}}, thank you for bringing this matter to our attention. We sincerely apologize for the inconvenience. We are investigating the issue and will update you as soon as possible.",
      Italian:
        "Gentile {{CustomerName}}, grazie per averci segnalato il problema. Ci scusiamo sinceramente per l'inconveniente. Stiamo verificando la situazione e la aggiorneremo al più presto."
    }
  },

  {
    id: "hotelComplaint",
    category: "Complaints",
    title: "Hotel Complaint",
    messages: {
      English:
        "Dear {{CustomerName}}, we are sorry to hear about the issue with your hotel. We have contacted the hotel management and are working towards a quick resolution.",
      Italian:
        "Gentile {{CustomerName}}, ci dispiace sapere del problema riscontrato presso l'hotel. Abbiamo già contattato la direzione della struttura per trovare una rapida soluzione."
    }
  },

  {
    id: "transferComplaint",
    category: "Complaints",
    title: "Transfer Complaint",
    messages: {
      English:
        "Dear {{CustomerName}}, we apologize for the inconvenience regarding your transfer service. We are coordinating with our transport partner and will keep you informed.",
      Italian:
        "Gentile {{CustomerName}}, ci scusiamo per l'inconveniente relativo al servizio di trasferimento. Stiamo collaborando con il nostro partner per risolvere la situazione."
    }
  },

  {
    id: "flightComplaint",
    category: "Complaints",
    title: "Flight Issue",
    messages: {
      English:
        "Dear {{CustomerName}}, we understand your concern regarding your flight. Although airline operations are outside our direct control, we are assisting you in finding the best available solution.",
      Italian:
        "Gentile {{CustomerName}}, comprendiamo la sua preoccupazione riguardo al volo. Sebbene le operazioni della compagnia aerea siano al di fuori del nostro controllo diretto, faremo il possibile per assisterla."
    }
  },

  {
    id: "refundProcessing",
    category: "Complaints",
    title: "Refund Processing",
    messages: {
      English:
        "Dear {{CustomerName}}, your refund request has been received and is currently being processed. We appreciate your patience and will notify you once the process is complete.",
      Italian:
        "Gentile {{CustomerName}}, la richiesta di rimborso è stata ricevuta ed è in fase di elaborazione. La ringraziamo per la pazienza e la informeremo non appena sarà completata."
    }
  },

  {
    id: "resolvedComplaint",
    category: "Complaints",
    title: "Issue Resolved",
    messages: {
      English:
        "Dear {{CustomerName}}, we are pleased to inform you that your reported issue has been resolved. Thank you for your patience and understanding.",
      Italian:
        "Gentile {{CustomerName}}, siamo lieti di informarla che il problema segnalato è stato risolto. La ringraziamo per la pazienza e la comprensione."
    }
  },

  {
    id: "apology",
    category: "Complaints",
    title: "Formal Apology",
    messages: {
      English:
        "Please accept our sincere apologies for the inconvenience caused. Your satisfaction is extremely important to us, and we are committed to improving your experience.",
      Italian:
        "La preghiamo di accettare le nostre più sincere scuse per il disagio arrecato. La sua soddisfazione è molto importante per noi e ci impegniamo a migliorare il nostro servizio."
    }
  },

  {
    id: "compensation",
    category: "Complaints",
    title: "Compensation Offered",
    messages: {
      English:
        "Dear {{CustomerName}}, as a gesture of goodwill, we would like to offer the following compensation. We hope this reflects our commitment to your satisfaction.",
      Italian:
        "Gentile {{CustomerName}}, come gesto di buona volontà desideriamo offrirle la seguente compensazione. Speriamo dimostri il nostro impegno verso la sua soddisfazione."
    }
  }
];

export default complaintTemplates;