(() => {
  // Solid nav once the hero is scrolled past
  const nav = document.querySelector("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });
  window.matchMedia("(min-width: 960px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // Floor plan toggle on each model card
  document.querySelectorAll("[data-plan-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const on = !card.classList.contains("is-plan");
      card.classList.toggle("is-plan", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "Photo" : "Floor plan";
    });
  });

  // Model filter chips
  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    document.querySelectorAll(".card[data-group]").forEach((c) => { c.hidden = f !== "all" && c.dataset.group !== f; });
  }));

  // Mobile lead bar appears once the hero's own buttons scroll away
  const bar = document.querySelector("[data-leadbar]");
  const heroActions = document.querySelector(".hero__actions");
  if (bar && heroActions && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      bar.classList.toggle("is-visible", !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(heroActions);
  } else if (bar) {
    bar.classList.add("is-visible");
  }

  // Lead tracking hook: every call / build link carries data-lead="<action>-<placement>".
  // Wire this to the site's analytics (GA4, Meta pixel) so calls and builds can be attributed.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lead]");
    if (!a) return;
    const [action, ...where] = a.dataset.lead.split("-");
    if (typeof window.gtag === "function") {
      window.gtag("event", action === "call" ? "phone_call_click" : "build_van_click", { placement: where.join("-") });
    }
    (window.dataLayer = window.dataLayer || []).push({ event: "lead_click", lead_action: action, lead_placement: where.join("-") });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
