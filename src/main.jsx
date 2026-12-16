import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import Form from "./latihan/Form.jsx";
import { ThemeContextProvider } from "./context/themeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
      <Form />
  </StrictMode>
);
