import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { DougakaOsdkRoot } from "./components/DougakaOsdkRoot";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <StrictMode>
      <DougakaOsdkRoot />
    </StrictMode>,
  );
}
