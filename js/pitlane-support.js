/* Pitlane theme support form.
   Sends through FormSubmit (formsubmit.co) as a normal form post, so a screenshot can be attached.
   The inbox is built from data-mail + data-host (never printed on the page). Once FormSubmit's
   confirmation email is approved, paste its random string into data-form and the address leaves the code.
   FormSubmit emails the sender the _autoresponse text as a confirmation, then returns them to ?sent=1. */
(function () {
  var form = document.querySelector("[data-support-form]");
  var sent = document.querySelector("[data-sent]");
  if (!form) return;

  if (/[?&]sent=1/.test(window.location.search)) {
    form.hidden = true;
    if (sent) { sent.hidden = false; sent.focus(); }
    return;
  }

  var error = form.querySelector("[data-error]");
  var subject = form.querySelector("[data-subject]");
  var target = (form.dataset.form || "").trim() || form.dataset.mail + "@" + form.dataset.host;
  form.action = "https://formsubmit.co/" + encodeURIComponent(target);

  // Accept a store address typed without https://, like storename.myshopify.com.
  var store = form.querySelector("#sp-store");
  function fixStore() {
    var v = store.value.trim();
    if (v && !/^https?:\/\//i.test(v)) store.value = "https://" + v.replace(/^\/+/, "");
  }
  store.addEventListener("blur", fixStore);

  form.addEventListener("submit", function (e) {
    fixStore();
    var bad = Array.prototype.filter.call(form.querySelectorAll("[required]"), function (el) { return !el.checkValidity(); });
    if (bad.length) {
      e.preventDefault();
      var short = { "sp-name": "your name", "sp-email": "your email", "sp-store": "your store URL", "sp-subject": "a subject", "sp-problem": "what the problem is" };
      var names = bad.map(function (el) { return short[el.id] || el.name; });
      if (names.length > 1) names[names.length - 1] = "and " + names[names.length - 1];
      var onlyEmail = bad.length === 1 && bad[0].type === "email" && bad[0].value;
      var onlyStore = bad.length === 1 && bad[0].id === "sp-store" && bad[0].value;
      error.textContent = onlyEmail ? "Please check your email address." : onlyStore ? "Please check your store URL, for example storename.myshopify.com." : "Please add " + names.join(names.length > 2 ? ", " : " ") + ".";
      error.hidden = false;
      bad[0].focus();
      return;
    }
    var file = form.querySelector("#sp-file");
    if (file.files && file.files[0] && file.files[0].size > 10 * 1024 * 1024) {
      e.preventDefault();
      error.textContent = "That file is over 10 MB. Try a smaller screenshot.";
      error.hidden = false; file.focus();
      return;
    }
    error.hidden = true;
    var theme = form.querySelector("#sp-theme").value;
    subject.value = theme + " support: " + form.querySelector("#sp-subject").value.trim();
    var btn = form.querySelector('[type="submit"]');
    btn.disabled = true; btn.textContent = "Sending…";
  });
})();
