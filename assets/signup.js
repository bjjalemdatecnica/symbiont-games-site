/* SKIDSTEER news sign-up (demo page, /news page and the QR code in the demo).
   Every form with data-signup sends to ONE place, set in SIGNUP below.

   NOW: a Google Form (answers land in a Google Sheet: Timestamp, Email, Consent, Source).
   LATER (MailerLite): change SIGNUP.kind to "mailerlite" and fill SIGNUP.mailerlite, or just
   import the Sheet as CSV (columns: email, consent text + date, source).

   CASL (Canada's anti-spam law): the box starts unticked, nothing is sent without it, and the
   consent text, date and page are saved with the address. */
const SIGNUP = {
  kind: "google",
  google: {
    // GOOGLE_FORM: the "formResponse" address and the entry numbers of the 3 short-answer questions
    action: "https://docs.google.com/forms/d/e/1FAIpQLSecW3IEwaHiYP_yzbNUJJh0SKnHNfKhXsj2gg98hmzEodUwBw/formResponse",
    email: "entry.625524466",
    consent: "entry.729459583",
    source: "entry.1795015158"
  },
  mailerlite: { action: "" }
};
const CONSENT_TEXT = "Yes, send me news about SKIDSTEER and other Symbiont Games titles by email. You can unsubscribe at any time. Symbiont Games, Steinbach, MB · contato@symbiontgames.ca";

document.querySelectorAll("form[data-signup]").forEach(form => {
  const email = form.querySelector("input[type=email]");
  const box = form.querySelector("input[type=checkbox]");
  const btn = form.querySelector("button[type=submit]");
  const msg = form.querySelector(".msg");
  const params = new URLSearchParams(location.search);
  const source = (params.get("src") || form.dataset.signup || "site").replace(/[^a-z0-9_\-]/gi, "").slice(0, 40);
  const sync = () => { btn.disabled = !(email.validity.valid && email.value && box.checked); };
  email.addEventListener("input", sync); box.addEventListener("change", sync); sync();
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (btn.disabled) return;
    const when = new Date().toISOString();
    btn.disabled = true; msg.textContent = "Sending…"; msg.className = "msg";
    try {
      if (SIGNUP.kind === "google" && SIGNUP.google.action) {
        const g = SIGNUP.google, fd = new FormData();
        fd.append(g.email, email.value.trim());
        fd.append(g.consent, CONSENT_TEXT + " | " + when + " | " + location.pathname);
        fd.append(g.source, source);
        await fetch(g.action, { method: "POST", mode: "no-cors", body: fd });
      } else if (SIGNUP.kind === "mailerlite" && SIGNUP.mailerlite.action) {
        const fd = new FormData(); fd.append("fields[email]", email.value.trim());
        await fetch(SIGNUP.mailerlite.action, { method: "POST", mode: "no-cors", body: fd });
      } else {
        throw new Error("sign-up not configured");
      }
      form.classList.add("done");
      msg.textContent = "You're on the list. Thank you! We'll only write when there's real news.";
      msg.className = "msg ok";
    } catch (err) {
      msg.textContent = "That didn't go through. Please try again in a minute, or write to contato@symbiontgames.ca.";
      msg.className = "msg bad"; sync();
    }
  });
});
