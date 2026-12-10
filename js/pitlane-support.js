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

  form.addEventListener("submit", function (e) {
    var bad = Array.prototype.filter.call(form.querySelectorAll("[required]"), function (el) { return !el.checkValidity(); });
    if (bad.length) {
      e.preventDefault();
      error.textContent = "Please fill in " + bad.map(function (el) { return form.querySelector('label[for="' + el.id + '"] .mono').textContent.toLowerCase(); }).join(", ") + ".";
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
