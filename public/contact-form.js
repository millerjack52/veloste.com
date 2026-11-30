/* Contact form on the static pages: same POST /api/contact the homepage
   ContactPane uses, against the deployed mailer (or the local dev server). */
(() => {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const API_BASE = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
    ? ""
    : "https://veloste-mailer.vercel.app";

  const status = form.querySelector(".form-status");
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
    };

    submit.disabled = true;
    submit.textContent = "Sending…";
    status.textContent = "";
    delete status.dataset.state;

    try {
      const res = await fetch(API_BASE + "/api/contact", {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        throw new Error("Too many messages. Please wait before trying again.");
      }
      if (!res.ok || (await res.json()).ok !== true) {
        throw new Error("Unable to send your message. Please try again.");
      }

      form.innerHTML =
        '<p class="contact-success" role="status" tabindex="-1">Thanks — we’ll get back to you shortly.</p>';
      form.querySelector(".contact-success").focus();
    } catch (err) {
      status.dataset.state = "error";
      status.textContent =
        (err && err.message ? err.message : "Failed to send message.") +
        " You can also email contact@veloste.com.";
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
  submit.disabled = false;
  form.hidden = false;
})();
