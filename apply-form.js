const applyDialogs = [...document.querySelectorAll(".apply-modal")];

function openApplyForm(model = "", plan = "", city = "") {
  const dialog = applyDialogs[0];
  if (!dialog) return;
  const form = dialog.querySelector(".apply-form");
  form.reset();
  form.elements.namedItem("model").value = model;
  form.elements.namedItem("plan").value = plan ? `${plan} months` : "";
  form.elements.namedItem("city").value = city || dialog.dataset.cityDefault || "";
  dialog.querySelectorAll(".field-error").forEach(error => {
    error.textContent = "";
    error.hidden = true;
  });
  form.querySelectorAll("[aria-invalid]").forEach(input => input.removeAttribute("aria-invalid"));
  dialog.querySelector(".apply-success-note").hidden = true;
  if (!dialog.open) dialog.showModal();
}

window.openApplyForm = openApplyForm;

document.querySelectorAll("[data-open-apply]").forEach(button => {
  button.addEventListener("click", () => {
    openApplyForm(button.dataset.model || "", button.dataset.plan || "", button.dataset.city || "");
  });
});

for (const dialog of applyDialogs) {
  const form = dialog.querySelector(".apply-form");
  dialog.querySelector(".apply-submit span")?.setAttribute("aria-hidden", "true");

  dialog.querySelector("[data-close-modal]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const fields = ["applicantName", "phone", "city", "model", "plan"];
    let firstInvalid = null;

    for (const name of fields) {
      const input = form.elements.namedItem(name);
      const error = form.querySelector(`[data-error="${name}"]`);
      let message = "";
      if (!String(data.get(name) || "").trim()) message = "This field is required.";
      else if (name === "phone" && !/^03\d{2}[- ]?\d{7}$/.test(String(data.get(name)).trim())) {
        message = "Enter a Pakistani mobile number, e.g. 0305-8205048.";
      }
      error.textContent = message;
      error.hidden = !message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
      if (message && !firstInvalid) firstInvalid = input;
    }

    const budget = String(data.get("downPayment") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (budget && (!/^\d+$/.test(budget) || Number(budget) < 0)) {
      const input = form.elements.namedItem("downPayment");
      input.setCustomValidity("Enter a non-negative amount in Pakistani rupees.");
      input.reportValidity();
      return;
    }
    form.elements.namedItem("downPayment").setCustomValidity("");

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const whatsappMessage = [
      "Assalam-o-Alaikum PakLaptop Scheme, mujhe laptop installment par chahiye.",
      `Name: ${String(data.get("applicantName")).trim()}`,
      `Mobile: ${String(data.get("phone")).trim()}`,
      `City: ${String(data.get("city")).trim()}`,
      `Laptop: ${String(data.get("model")).trim()}`,
      `Plan: ${String(data.get("plan")).trim()}`,
      `Down payment budget: Rs. ${budget || "Not specified"}`,
      `Message: ${message || "—"}`,
      "Please stock, final price, monthly installment aur delivery confirm kar dein."
    ].join("\n");
    const whatsappUrl = `https://wa.me/923058205048?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    dialog.querySelector(".apply-success-note").hidden = false;
  });
}
