// Gallery: filter by make, and a full-screen viewer with arrow keys
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const buttons = $$(".filters button"), items = $$("#vans li"), list = $("#vans .tiles");
  const filter = (k) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === k));
    items.forEach((li) => { li.hidden = k !== "all" && li.dataset.k !== k; });
    list.classList.toggle("few", k !== "all");
    $("[data-count]").textContent = `${items.filter((li) => !li.hidden).length} vans shown`;
  };
  buttons.forEach((b) => b.addEventListener("click", () => filter(b.dataset.f)));

  const box = $(".box"), pic = $("img", box), name = $("figcaption strong", box), sub = $("figcaption span", box), link = $("figcaption a", box);
  let set = [], at = 0;
  const show = (i) => {
    at = (i + set.length) % set.length;
    const t = set[at], img = $("img", t), cut = t.classList.contains("stage");
    pic.src = img.getAttribute("src"); pic.alt = img.alt;
    $(".box__s", box).classList.toggle("cut", cut);
    name.textContent = $("strong", t).textContent; sub.textContent = $(".tile__t span", t)?.textContent || "";
    link.textContent = cut ? "Design one like this" : "Design your van";
    link.href = "build.html" + (cut ? "#" + t.dataset.build : "");
  };
  $$(".tile").forEach((t) => t.addEventListener("click", () => {
    set = $$("li:not([hidden]) .tile", t.closest("[data-group]")); show(set.indexOf(t)); box.showModal();
  }));
  $("[data-x]", box).addEventListener("click", () => box.close());
  $("[data-p]", box).addEventListener("click", () => show(at - 1));
  $("[data-n]", box).addEventListener("click", () => show(at + 1));
  box.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) show(at + d); });
  box.addEventListener("close", () => $$(".tile").find((t) => t === set[at])?.focus());
}
