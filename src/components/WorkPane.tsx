import React, { useLayoutEffect, useRef } from "react";

type Shot =
  | { kind: "image"; src: string; srcSet?: string; alt: string }
  | { kind: "mark" };

const CASE_STUDIES: ReadonlyArray<{
  id: string;
  title: string;
  body: string;
  tags: readonly string[];
  shots: readonly Shot[];
  href: string | null;
  linkLabel: string;
}> = [
  {
    id: "juniper-hotel",
    title: "The Juniper Hotel & Bistro",
    body: "A custom hospitality platform pairing an immersive guest experience with more than 30 purpose-built WordPress blocks, structured room and event content, booking journeys, and operational tools.",
    tags: ["UX/UI design", "Custom WordPress", "Operational tools"],
    shots: [
      {
        kind: "image",
        src: "/case-studies/juniper-hotel/assets/juniper-hero-768.webp",
        srcSet: "/case-studies/juniper-hotel/assets/juniper-hero-384.webp 384w, /case-studies/juniper-hotel/assets/juniper-hero-768.webp 768w, /case-studies/juniper-hotel/assets/juniper-hero-1280.webp 1280w, /case-studies/juniper-hotel/assets/juniper-hero.webp 2560w",
        alt: "The Juniper Hotel overlooking a Rocky Mountain valley in Banff",
      },
      {
        kind: "image",
        src: "/case-studies/juniper-hotel/assets/juniper-deluxe-king-768.webp",
        srcSet: "/case-studies/juniper-hotel/assets/juniper-deluxe-king-384.webp 384w, /case-studies/juniper-hotel/assets/juniper-deluxe-king-768.webp 768w, /case-studies/juniper-hotel/assets/juniper-deluxe-king-1280.webp 1280w, /case-studies/juniper-hotel/assets/juniper-deluxe-king.webp 1920w",
        alt: "A deluxe king room at The Juniper Hotel",
      },
      {
        kind: "image",
        src: "/case-studies/juniper-hotel/assets/juniper-patio-768.webp",
        srcSet: "/case-studies/juniper-hotel/assets/juniper-patio-384.webp 384w, /case-studies/juniper-hotel/assets/juniper-patio-768.webp 768w, /case-studies/juniper-hotel/assets/juniper-patio-1280.webp 1280w, /case-studies/juniper-hotel/assets/juniper-patio.webp 2560w",
        alt: "Guests overlooking the mountains from The Juniper patio",
      },
    ],
    href: "/case-studies/juniper-hotel/",
    linkLabel: "Read case study",
  },
  {
    id: "golden-electrical",
    title: "Golden Electrical Contracting",
    body: "A full redesign rebuilt as a static Next.js site published to GitHub Pages, with a Cloudflare Worker contact mailer, so the company keeps a modern website and a working enquiry form with no monthly hosting costs.",
    tags: ["Redesign", "Static Next.js", "Zero-cost hosting"],
    shots: [
      {
        kind: "image",
        src: "/case-studies/golden-electrical/assets/ge-home-hero.webp",
        alt: "The Golden Electrical Contracting homepage with the crew in front of their trucks",
      },
      {
        kind: "image",
        src: "/case-studies/golden-electrical/assets/ge-home-panels.webp",
        alt: "Slanted section dividers and photo panels on the Golden Electrical homepage",
      },
      {
        kind: "image",
        src: "/case-studies/golden-electrical/assets/ge-contact-form.webp",
        alt: "The Golden Electrical contact form with a Cloudflare Turnstile check",
      },
    ],
    href: "/case-studies/golden-electrical/",
    linkLabel: "Read case study",
  },
  {
    id: "veloste",
    title: "Veloste.com",
    body: "This site. A chrome mark rendered live in WebGL, driven by a one-dimensional scroll axis that floods the page white to open About and Contact. The model ships meshopt-compressed at under 200 KB, with rendering tuned for responsive interaction across devices.",
    tags: ["React Three Fiber", "Motion design", "Performance"],
    shots: [
      {
        kind: "image",
        src: "/case-studies/veloste/assets/veloste-landing.webp",
        alt: "The Veloste landing: a chrome star rendered live in WebGL over the wordmark",
      },
      {
        kind: "image",
        src: "/case-studies/veloste/assets/veloste-flood.webp",
        alt: "The white flood growing from the star tip as the Contact pane opens",
      },
      {
        kind: "image",
        src: "/case-studies/veloste/assets/veloste-about.webp",
        alt: "The About pane: black display type on white",
      },
    ],
    href: "/case-studies/veloste/",
    linkLabel: "Read case study",
  },
];

export default function WorkPane({
  onClose,
}: {
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerSlot = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const quoteRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const slot = headerSlot.current;
    const nav = document.getElementById("home-nav");
    if (!dialog || !slot || !nav || !nav.parentNode) return;
    const trigger = document.activeElement;
    const parent = nav.parentNode;
    const next = nav.nextSibling;
    const work = nav.querySelector("#work")!;
    const previous = nav.querySelector("[aria-current]");
    previous?.removeAttribute("aria-current");
    work.setAttribute("aria-current", "location");
    // A modal makes everything outside it inert. Bring the same header inside.
    slot.append(nav);
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      const focusTarget = nav.contains(document.activeElement) ? document.activeElement : trigger;
      dialog.close();
      parent.insertBefore(nav, next);
      work.removeAttribute("aria-current");
      previous?.setAttribute("aria-current", "location");
      if (focusTarget instanceof HTMLElement && focusTarget.isConnected) {
        focusTarget.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="work-overlay"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const first = headerSlot.current?.querySelector("a");
        const last = quoteRef.current;
        if (event.shiftKey && event.target === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && event.target === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      aria-label="Case studies"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div ref={headerSlot} />
      <div className="work-scroll">
        <div className="work-shell">
          <header className="work-header">
            <h2 className="work-title">Case Studies</h2>
            <button
              ref={closeRef}
              type="button"
              className="work-close"
              onClick={onClose}
              aria-label="Close case studies"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 3L13 13M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <div className="work-grid">
            {CASE_STUDIES.map((cs) => (
              <article key={cs.id} className="work-card">
                <div className="work-card__content">
                  <h2 className="work-card__title">{cs.title}</h2>
                  <p className="work-card__body">{cs.body}</p>
                  <div className="work-meta-row">
                    <ul className="work-tags" aria-label="Project scope">
                      {cs.tags.map((tag) => (
                        <li key={tag} className="work-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {cs.href ? (
                      <a className="work-link" href={cs.href}>
                        {cs.linkLabel}
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                          <path
                            d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    ) : (
                      <span className="work-link work-link--static">
                        {cs.linkLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className="work-gallery"
                  role="group"
                  aria-label={`${cs.title} gallery`}
                >
                  {cs.shots.map((shot, i) =>
                    shot.kind === "image" ? (
                      <figure className="work-shot" key={shot.src}>
                        <img
                          src={shot.src}
                          srcSet={shot.srcSet}
                          sizes={shot.srcSet ? "(max-width: 568px) 74vw, 420px" : undefined}
                          alt={shot.alt}
                          loading={cs.id === "juniper-hotel" && i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          draggable={false}
                        />
                      </figure>
                    ) : (
                      <figure
                        className="work-shot work-shot--dark"
                        key="mark"
                        aria-label="Veloste chrome star mark"
                      >
                        <span className="work-card__mark">V</span>
                      </figure>
                    ),
                  )}
                </div>
              </article>
            ))}

            <article className="work-card work-card--cta">
              <div className="work-card__content">
                <h2 className="work-card__title">Your project.</h2>
                <p className="work-card__body">
                  Share your business type, timeline, and budget range — we
                  reply with a recommended scope and next steps.
                </p>
                <a ref={quoteRef} className="work-cta" href="/web-developer-brisbane/#contact">
                  Start a conversation
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </dialog>
  );
}
