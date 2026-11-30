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
  void import("./App").then(({ mountScene }) => mountScene()).catch(() => {
    // The static homepage remains available if the scene bundle cannot load.
  });
}

if (!openLegacySection()) {
  window.addEventListener("hashchange", openLegacySection);
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const optional = window.matchMedia("(max-width: 640px), (prefers-reduced-motion: reduce)").matches || connection?.saveData;
  if (optional) {
    const button = document.querySelector<HTMLButtonElement>(".enable-scene")!;
    button.hidden = false;
    button.addEventListener("click", () => {
      button.hidden = true;
      document.getElementById("work")?.focus({ preventScroll: true });
      loadScene();
    }, { once: true });
  } else {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(loadScene, { timeout: 1500 });
      } else {
        loadScene();
      }
    }));
  }
}
