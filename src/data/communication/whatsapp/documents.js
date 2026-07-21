const documentTemplates = [
  {
    id: "passportCopy",
    category: "Documents",
    title: "Passport Copy Request",
    messages: {
      English:
        "Dear {{CustomerName}}, kindly send us a clear scanned copy of your passport (photo page) to proceed with your booking for {{Destination}}.",
      Italian:
        "Gentile {{CustomerName}}, la preghiamo di inviarci una copia chiara della pagina principale del passaporto per procedere con la prenotazione per {{Destination}}."
    }
  },

  {
    id: "photoRequest",
    category: "Documents",
    title: "Passport Photo Request",
    messages: {
      English:
        "Dear {{CustomerName}}, please send us a recent passport-size photograph with a white background for your travel documentation.",
      Italian:
        "Gentile {{CustomerName}}, la preghiamo di inviarci una fototessera recente con sfondo bianco per la documentazione di viaggio."
    }
  },

  {
    id: "missingDocuments",
    category: "Documents",
    title: "Missing Documents",
    messages: {
      English:
        "Dear {{CustomerName}}, we are still waiting to receive some required travel documents. Kindly send the pending documents at your earliest convenience.",
      Italian:
        "Gentile {{CustomerName}}, siamo ancora in attesa di alcuni documenti necessari. La preghiamo di inviarli il prima possibile."
    }
  },

  {
    id: "documentsReceived",
    category: "Documents",
    title: "Documents Received",
    messages: {
      English:
        "Thank you {{CustomerName}}. We have successfully received all your travel documents. Your booking process is continuing.",
      Italian:
        "Grazie {{CustomerName}}. Abbiamo ricevuto correttamente tutta la documentazione di viaggio. La procedura di prenotazione sta proseguendo."
    }
  },

  {
    id: "voucherSent",
    category: "Documents",
    title: "Voucher Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, your travel voucher has been issued successfully. Please keep both a digital and printed copy during your trip.",
      Italian:
        "Gentile {{CustomerName}}, il voucher di viaggio è stato emesso con successo. La invitiamo a conservarne una copia digitale e cartacea."
    }
  },

  {
    id: "invoiceSent",
    category: "Documents",
    title: "Invoice Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, your invoice has been attached. Please review it and let us know if you require any modifications.",
      Italian:
        "Gentile {{CustomerName}}, la fattura è allegata. La invitiamo a verificarla e a comunicarci eventuali modifiche necessarie."
    }
  },

  {
    id: "travelItinerary",
    category: "Documents",
    title: "Travel Itinerary Sent",
    messages: {
      English:
        "Dear {{CustomerName}}, attached is your complete travel itinerary for {{Destination}}. We hope you have a wonderful journey.",
      Italian:
        "Gentile {{CustomerName}}, in allegato trova l'itinerario completo del suo viaggio verso {{Destination}}. Le auguriamo un piacevole soggiorno."
    }
  },

  {
    id: "finalDocuments",
    category: "Documents",
    title: "Final Travel Documents",
    messages: {
      English:
        "Dear {{CustomerName}}, all your travel documents are now ready. Please review everything carefully before your departure.",
      Italian:
        "Gentile {{CustomerName}}, tutti i documenti di viaggio sono pronti. La invitiamo a controllarli attentamente prima della partenza."
    }
  }
];

export default documentTemplates;