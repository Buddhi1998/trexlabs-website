import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { preloadRoute } from "./App";
import { initSecurity } from "./lib/security";
import "./styles/site.css";
import "./styles/react.css";
import "./styles/extras.css";

initSecurity();

// Open the page's own code first, then replace the prebuilt HTML with the live app in one step.
const path = import.meta.env.VITE_ROUTER === "hash" ? location.hash.slice(1).split(/[?#]/)[0] || "/" : location.pathname;
void preloadRoute(path).then(() => {
  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  // Prebuilt page: attach to the existing HTML (no re-paint). Development and the static build: render fresh.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
