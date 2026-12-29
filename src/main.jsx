import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./Home_Page/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/700.css";
import "@fontsource/abhaya-libre/600.css";
import "@fontsource/abhaya-libre/700.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/lexend/700.css";
import "./main.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);
