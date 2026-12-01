import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LogoScene from "./scenes/LogoScene";
import { takeInitialScroll } from "./controls/initialScroll";

function restoreStaticHome() {
  takeInitialScroll();
  document.documentElement.classList.remove("scene-ready", "veloste-light", "veloste-panel-open");
}

export function mountScene() {
  const container = document.getElementById("root")!;
  const root = createRoot(container, { onUncaughtError: restoreStaticHome });
  container.addEventListener("webglcontextlost", () => {
    restoreStaticHome();
    root.unmount();
  }, { capture: true, once: true });
  root.render(<StrictMode><LogoScene /></StrictMode>);
}
