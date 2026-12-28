// Shared by the two forms: marks what is missing, returns true when the form is ready to send
window.checkForm = (form, err) => {
  const bad = [...form.querySelectorAll("input[required]")].filter((i) => {
    const ok = i.value.trim() && i.checkValidity() && (i.type !== "tel" || i.value.replace(/\D/g, "").length >= 10);
    i.setAttribute("aria-invalid", !ok);
    return !ok;
  });
  const names = bad.map((i) => i.labels[0].querySelector("span").textContent.replace(/^(?!ZIP)./, (c) => c.toLowerCase()));
  err.textContent = bad.length ? `Please check your ${names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.at(-1) : names[0]}.` : "";
  bad[0]?.focus();
  return !bad.length;
};
