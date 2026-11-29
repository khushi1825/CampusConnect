
import React from "react";
import ReactDOM from "react-dom/client";
import EventsHome from "../pages/EventsHome";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <EventsHome showAdmin={true} />
  </React.StrictMode>
);
