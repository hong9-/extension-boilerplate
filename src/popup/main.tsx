import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import Popup from "../components/Popup";

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);
root.render(<Popup />);
