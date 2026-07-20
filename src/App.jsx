import { Routes, Route } from "react-router-dom";
import Activities from "./pages/Activities";
import Excursions from "./pages/Excursions";
import Dashboard from "./pages/Dashboard";
import Hotels from "./pages/Hotels";
import Tours from "./pages/Tours";
import EmailGenerator from "./pages/EmailGenerator";
import WhatsAppGenerator from "./pages/WhatsAppGenerator";
import KnowledgeBase from "./pages/KnowledgeBase";
import Settings from "./pages/Settings";
import Itineraries from "./pages/Itineraries";
import QuoteBuilder from "./pages/QuoteBuilder";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/tours" element={<Tours />} />
      <Route path="/activities" element={<Activities />} />
      <Route path="/excursions" element={<Excursions />} />
      <Route path="/email" element={<EmailGenerator />} />
      <Route path="/whatsapp" element={<WhatsAppGenerator />} />
      <Route path="/knowledge" element={<KnowledgeBase />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/itineraries" element={<Itineraries />} />
      <Route path="/quote" element={<QuoteBuilder />} />
    </Routes>
  );
}

export default App;