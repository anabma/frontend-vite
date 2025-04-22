import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import { Provider } from "./provider.tsx";
import "@fontsource-variable/fira-code";
import "@fontsource-variable/inter";
import "@/styles/globals.css";
import Layout from "./layouts/DefaultLayout";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider>
        <Layout>
        <App />
        </Layout>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
);
