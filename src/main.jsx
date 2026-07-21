import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { InquiryProvider } from "./context/InquiryContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <InquiryProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </InquiryProvider>
  </React.StrictMode>
);