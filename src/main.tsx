import { captureInitialScroll, takeInitialScroll } from "./controls/initialScroll";

const servicePage = "/web-developer-brisbane/";
const legacySections: Record<string, string> = {
  "#about": "#services",
  "#contact": "#contact",
  "#work": "#work",
};

function openLegacySection() {
  const section = legacySections[window.location.hash];
  if (section) window.location.replace(servicePage + section);
  return Boolean(section);
}

function loadScene() {
  captureInitialScroll();
  void import("./App").then(({ mountScene }) => mountScene()).catch(() => {
    takeInitialScroll();
  });
}

if (!openLegacySection()) {
  window.addEventListener("hashchange", openLegacySection);
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const limitEffects = window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData;
  const compact = window.matchMedia("(max-width: 640px)").matches;
  let optedIn = false;
  if (compact && !limitEffects) {
    try { optedIn = sessionStorage.getItem("veloste:explore-3d") === "yes"; } catch { /* Storage is optional. */ }
  }
  if (limitEffects || (compact && !optedIn)) {
    const button = document.querySelector<HTMLButtonElement>(".enable-scene")!;
    button.hidden = false;
    button.addEventListener("click", () => {
      if (compact && !limitEffects) {
        try { sessionStorage.setItem("veloste:explore-3d", "yes"); } catch { /* Continue in this document. */ }
      }
      button.hidden = true;
      document.getElementById("work")?.focus({ preventScroll: true });
      loadScene();
    }, { once: true });
  } else {
    loadScene();
  }
}
