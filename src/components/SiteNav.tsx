import { useEffect } from "react";

type Pane = "about" | "contact";

// The primary links are also the no-script navigation. Enhance ordinary clicks
// only while the scene is ready, keeping native link and new-tab behaviour.
export default function SiteNav({ onOpenWork, onCloseWork, onPrefetchWork }: {
  onOpenWork: () => void;
  onCloseWork: () => void;
  onPrefetchWork: () => void;
}) {
  useEffect(() => {
    const nav = document.getElementById("home-nav")!;
    const work = document.getElementById("work")!;
    let activePane: Pane | null = null;
    function updatePane(pane: Pane, event: Event) {
      const active = (event as CustomEvent<{ active: boolean }>).detail.active;
      const link = document.getElementById(pane)!;
      if (active) {
        activePane = pane;
        link.setAttribute("aria-current", "location");
      } else {
        if (activePane === pane) activePane = null;
        link.removeAttribute("aria-current");
      }
    }
    const aboutChanged = (event: Event) => updatePane("about", event);
    const contactChanged = (event: Event) => updatePane("contact", event);
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!document.documentElement.classList.contains("scene-ready")) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || !["home", "about", "work", "contact"].includes(link.id)) return;
      event.preventDefault();
      if (link.id === "home") {
        onCloseWork();
        window.dispatchEvent(new CustomEvent("veloste:setProgress", { detail: { p: 0, immediate: true } }));
        return;
      }
      const inWork = Boolean(nav.closest("dialog[open]"));
      if (inWork) onCloseWork();
      if (link.id === "work") {
        if (!inWork) onOpenWork();
      }
      else {
        const p = !inWork && activePane === link.id ? 0 : link.id === "about" ? -1 : 1;
        window.dispatchEvent(new CustomEvent("veloste:setProgress", { detail: { p } }));
      }
    }
    nav.addEventListener("click", navigate);
    work.addEventListener("mouseenter", onPrefetchWork);
    work.addEventListener("focus", onPrefetchWork);
    window.addEventListener("veloste:leftInteractive", aboutChanged);
    window.addEventListener("veloste:rightInteractive", contactChanged);
    return () => {
      nav.removeEventListener("click", navigate);
      work.removeEventListener("mouseenter", onPrefetchWork);
      work.removeEventListener("focus", onPrefetchWork);
      window.removeEventListener("veloste:leftInteractive", aboutChanged);
      window.removeEventListener("veloste:rightInteractive", contactChanged);
      nav.querySelector("[aria-current]")?.removeAttribute("aria-current");
    };
  }, [onOpenWork, onCloseWork, onPrefetchWork]);
  return null;
}
