import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes.tsx";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename="/lms-project/">
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  </BrowserRouter>
);
