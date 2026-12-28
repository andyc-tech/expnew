// Contact form. contact.html#brochure opens it on the brochure request. Design preview: nothing is sent.
{
  const form = document.getElementById("cform"), which = document.getElementById("which"), done = form.querySelector(".done");
  const sync = () => { which.hidden = form.about.value !== "brochure"; };
  const fromHash = () => { if (location.hash === "#brochure") { document.getElementById("a-brochure").checked = true; sync(); form.scrollIntoView(); } };
  form.addEventListener("change", sync); addEventListener("hashchange", fromHash); sync(); fromHash();
  form.addEventListener("submit", (e) => {
    e.preventDefault(); done.hidden = true;
    if (!checkForm(form, form.querySelector(".err"))) return;
    form.reset(); sync(); done.hidden = false;
    done.textContent = "This is a design preview, so nothing was sent. On the finished site, the request goes to the team you picked.";
  });
}
