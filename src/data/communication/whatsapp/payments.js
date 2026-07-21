const paymentTemplates = [
  {
    id: "paymentRequest",
    category: "Payments",
    title: "Payment Request",
    messages: {
      English:
        "Dear {{CustomerName}}, to proceed with your booking for {{Destination}}, kindly complete the payment at your earliest convenience. Once received, we will immediately confirm all services.",

      Italian:
        "Gentile {{CustomerName}}, per procedere con la prenotazione per {{Destination}}, la invitiamo gentilmente ad effettuare il pagamento quanto prima. Una volta ricevuto, confermeremo immediatamente tutti i servizi."
    }
  },

  {
    id: "paymentReceived",
    category: "Payments",
    title: "Payment Received",
    messages: {
      English:
        "Thank you {{CustomerName}}. We have successfully received your payment for {{Destination}}. Your booking process is now underway.",

      Italian:
        "Grazie {{CustomerName}}. Abbiamo ricevuto con successo il pagamento per {{Destination}}. La procedura di prenotazione è ora in corso."
    }
  },

  {
    id: "paymentReminder",
    category: "Payments",
    title: "Payment Reminder",
    messages: {
      English:
        "Hello {{CustomerName}}, this is a gentle reminder regarding the pending payment for your trip to {{Destination}}. Please let us know if you need any assistance.",

      Italian:
        "Buongiorno {{CustomerName}}, questo è un gentile promemoria riguardante il pagamento in sospeso per il suo viaggio a {{Destination}}. Restiamo a disposizione per qualsiasi assistenza."
    }
  },

  {
    id: "paymentConfirmed",
    category: "Payments",
    title: "Payment Confirmation",
    messages: {
      English:
        "Dear {{CustomerName}}, your payment has been confirmed successfully. Thank you for choosing AFAQ Travel. We are preparing the remaining travel documents.",

      Italian:
        "Gentile {{CustomerName}}, il suo pagamento è stato confermato con successo. Grazie per aver scelto AFAQ Travel. Stiamo preparando i restanti documenti di viaggio."
    }
  },

  {
    id: "balanceDue",
    category: "Payments",
    title: "Balance Due",
    messages: {
      English:
        "Dear {{CustomerName}}, this is a reminder that the remaining balance for your booking to {{Destination}} is still pending. Kindly complete it before the due date to avoid delays.",

      Italian:
        "Gentile {{CustomerName}}, le ricordiamo che il saldo rimanente per la prenotazione a {{Destination}} è ancora in sospeso. La preghiamo di completarlo entro la data prevista per evitare ritardi."
    }
  }
];

export default paymentTemplates;