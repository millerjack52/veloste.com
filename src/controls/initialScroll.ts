let pendingPixels = 0;
let listeners: AbortController | undefined;

export function wheelPixels(event: WheelEvent) {
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  return event.deltaY * unit;
}

// A return from a separate HTML page needs a new canvas. Keep the visitor's
// first gesture while the model loads without blocking any fallback links.
export function captureInitialScroll() {
  listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };
  let lastY: number | undefined;
  window.addEventListener("wheel", (event) => {
    if (!event.ctrlKey) pendingPixels += wheelPixels(event);
  }, options);
  window.addEventListener("touchstart", (event) => {
    lastY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
  }, options);
  window.addEventListener("touchmove", (event) => {
    const y = event.touches.length === 1 ? event.touches[0].clientY : undefined;
    if (lastY !== undefined && y !== undefined) pendingPixels += lastY - y;
    lastY = y;
  }, options);
  document.getElementById("home")?.addEventListener("click", () => {
    pendingPixels = 0;
  }, options);
}

export function takeInitialScroll() {
  listeners?.abort();
  listeners = undefined;
  const pixels = pendingPixels;
  pendingPixels = 0;
  return pixels;
}
