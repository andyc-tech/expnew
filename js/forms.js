// Shared by the two forms: marks what is missing, returns true when the form is ready to send
window.checkForm = (form, err) => {
  const bad = [...form.querySelectorAll("input[required]")].filter((i) => {
    let ok = i.value.trim() && i.checkValidity() && (i.type !== "tel" || i.value.replace(/\D/g, "").length >= 10);
    // "Phone or email" takes either one
    if (ok && i.id === "f-reach" && !/^\S+@\S+\.\S+$/.test(i.value.trim()) && i.value.replace(/\D/g, "").length < 10) ok = false;
    if (ok && /zip$/.test(i.id) && !/^\d{5}(-?\d{4})?$/.test(i.value.trim())) ok = false;
    i.setAttribute("aria-invalid", !ok);
    return !ok;
  });
  const hint = { "f-reach": "phone (10 digits) or email", "f-zip": "5-digit ZIP code" };
  const names = bad.map((i) => (i.value.trim() && hint[i.id]) || i.labels[0].querySelector("span").textContent.replace(/^(?!ZIP)./, (c) => c.toLowerCase()));
  err.textContent = bad.length ? `Please check your ${names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.at(-1) : names[0]}.` : "";
  bad[0]?.focus();
  return !bad.length;
};
