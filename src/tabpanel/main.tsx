import React from "react";
import { createRoot } from "react-dom/client";
import "../popup/styles.css";
import Tabpanel from "../components/Tabpanel";

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);
root.render(<Tabpanel />);
