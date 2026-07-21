import generalTemplates from "./general";
import quotationTemplates from "./quotation";
import bookingTemplates from "./booking";
import paymentTemplates from "./payments";
import hotelTemplates from "./hotels";
import flightTemplates from "./flights";
import transferTemplates from "./transfers";
import visaTemplates from "./visa";
import documentTemplates from "./documents";
import excursionTemplates from "./excursions";
import followUpTemplates from "./followup";
import complaintTemplates from "./complaints";

const whatsappTemplates = [
  ...generalTemplates,
  ...quotationTemplates,
  ...bookingTemplates,
  ...paymentTemplates,
  ...hotelTemplates,
  ...flightTemplates,
  ...transferTemplates,
  ...visaTemplates,
  ...documentTemplates,
  ...excursionTemplates,
  ...followUpTemplates,
  ...complaintTemplates,
];

export default whatsappTemplates;