// Shared by the three homepage samples. Every part is optional: a sample uses what its markup has.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  // Header turns solid once the page scrolls
  const top = $(".top");
  const solid = () => top.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", solid, { passive: true }); solid();

  // Menu: the page behind goes inert while it is open
  const burger = $(".burger"), menu = $(".menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Menu");
    menu.hidden = !open; top.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    $$("main, footer, .leadbar").forEach((el) => { el.inert = open; });
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });

  // Scrollers with previous/next buttons and, where present, one tab per slide
  $$("[data-scroller]").forEach((box) => {
    const row = $(".scroller", box), slides = [...row.children], tabs = $$("[data-go]", box);
    const [prev, next] = ["prev", "next"].map((n) => $(`[data-${n}]`, box));
    const at = () => slides.reduce((b, s, i) => Math.abs(s.offsetLeft - slides[0].offsetLeft - row.scrollLeft) < Math.abs(slides[b].offsetLeft - slides[0].offsetLeft - row.scrollLeft) ? i : b, 0);
    const go = (i) => row.scrollTo({ left: slides[Math.max(0, Math.min(i, slides.length - 1))].offsetLeft - slides[0].offsetLeft, behavior: smooth });
    const sync = () => {
      tabs.forEach((t, i) => t.setAttribute("aria-pressed", i === at()));
      if (prev) prev.disabled = row.scrollLeft < 4;
      if (next) next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 4;
    };
    prev?.addEventListener("click", () => go(at() - 1));
    next?.addEventListener("click", () => go(at() + 1));
    tabs.forEach((t, i) => t.addEventListener("click", () => go(i)));
    row.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && e.target === row) { e.preventDefault(); go(at() + d); } });
    row.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); sync();
  });

  // Van finder (sample C): platform and seats pick the floor plan and the links
  const finder = $("[data-finder]");
  if (finder) {
    const site = "https://www.explorervan.com/";
    const vans = {
      "chevy-7": ["Chevrolet & GMC, 7 passenger", "Two captain's chairs in the second row and a rear sofa that folds down for cargo.", "7-passenger-chevy-gmc/", "7pass_overheads_seethru-chevy-gmc"],
      "chevy-9": ["Chevrolet & GMC, 9 passenger", "Four captain's chairs over two rows, plus a rear sofa that folds down for cargo.", "9-passenger-chevy-gmc/", "9pass_overheads_seethru-chevy-gmc"],
      "ford-7": ["Ford Transit, 7 passenger", "Two captain's chairs in the second row and a rear sofa that folds down for cargo.", "7-passenger-ford-transit/", "7pass_overheads_seethru-ford-tarnsit"],
      "ford-9": ["Ford Transit, 9 passenger", "Four captain's chairs over two rows, plus a rear sofa that folds down for cargo.", "9-passenger-ford-transit/", "9pass_overheads_seethru-ford-tarnsit"],
      sprinter: ["Mercedes-Benz Sprinter", "Mercedes-Benz engineering, finished inside by Explorer. Call a van specialist for the seating layouts.", "mercedes-benz-sprinter/", ""],
    };
    const val = (n) => $(`input[name=${n}]:checked`, finder).value;
    const draw = () => {
      const base = val("base"), sprinter = base === "sprinter", key = sprinter ? base : `${base}-${val("seats")}`;
      const [name, line, path, plan] = vans[key];
      $("[data-seats]", finder).disabled = sprinter;
      $("[data-name]", finder).textContent = name;
      $("[data-line]", finder).textContent = line;
      $("[data-details]", finder).href = site + path;
      $("[data-design]", finder).dataset.lead = `design-finder-${key}`;
      const img = $("[data-plan]", finder);
      img.hidden = !plan; $("[data-noplan]", finder).hidden = !!plan;
      if (plan) { img.src = `assets/diagrams/${plan}.webp`; img.alt = `Overhead floor plan of the ${name} layout, with the seats up and folded for cargo`; }
    };
    finder.addEventListener("change", draw); draw();
  }

  // Phone lead bar: hidden while a section already shows both lead buttons
  const bar = $(".leadbar"), seen = new Set();
  const lead = new IntersectionObserver((es) => {
    es.forEach((e) => seen[e.isIntersecting ? "add" : "delete"](e.target));
    bar?.classList.toggle("on", !seen.size);
  });
  $$("main .actions[data-both]").forEach((a) => lead.observe(a));

  // Lead tracking hook: data-lead is "<call|design|brochure>-<placement>"
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lead]");
    if (!a) return;
    const [action, ...where] = a.dataset.lead.split("-");
    (window.dataLayer = window.dataLayer || []).push({ event: "lead_click", lead_action: action, lead_placement: where.join("-") });
  });
}
