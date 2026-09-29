(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Reveal on scroll. Set up first: the head script un-hides everything if this never runs.
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }
  window.__explorerReady = true;

  // Solid nav once the page scrolls
  const nav = document.querySelector("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu: the rest of the page goes inert while it is open
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const outside = document.querySelectorAll("main, footer, [data-leadbar]");
  const setMenu = (open, returnFocus) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Menu";
    menu.hidden = !open;
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    outside.forEach((el) => { el.inert = open; });
    if (!open && returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden, false));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false, false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false, true); });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) setMenu(false, false); });

  // Photo / floor plan switch on each model card
  document.querySelectorAll(".card__view").forEach((group) => {
    const card = group.closest(".card");
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      card.classList.toggle("is-plan", btn.dataset.view === "plan");
      group.querySelectorAll("[data-view]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    });
  });

  // Phone model carousel: progress line under the cards
  const cards = document.querySelector("[data-cards]");
  const progress = document.querySelector("[data-cards-progress]");
  const updateProgress = () => {
    if (!cards || !progress) return;
    const max = cards.scrollWidth - cards.clientWidth;
    progress.hidden = max <= 1;
    if (max <= 1) return;
    progress.style.setProperty("--thumb", (cards.clientWidth / cards.scrollWidth).toFixed(4));
    progress.style.setProperty("--pos", Math.min(1, cards.scrollLeft / max).toFixed(4));
  };
  if (cards) cards.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Model filters
  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    document.querySelectorAll(".card[data-group]").forEach((c) => { c.hidden = f !== "all" && c.dataset.group !== f; });
    if (cards) cards.scrollLeft = 0;
    updateProgress();
  }));

  // Gallery arrows (desktop); an arrow that hits the end hands focus to the other one
  const rail = document.querySelector("[data-rail]");
  const prev = document.querySelector("[data-rail-prev]");
  const next = document.querySelector("[data-rail-next]");
  if (rail && prev && next) {
    const step = (dir) => rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: reduceMotion.matches ? "auto" : "smooth" });
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    const setOff = (btn, off, other) => {
      if (off && document.activeElement === btn && !other.disabled) other.focus();
      btn.disabled = off;
    };
    const syncRail = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setOff(prev, rail.scrollLeft <= 2, next);
      setOff(next, rail.scrollLeft >= max - 2, prev);
    };
    rail.addEventListener("scroll", syncRail, { passive: true });
    window.addEventListener("resize", syncRail);
    syncRail();
  }

  // Lead bar: shows once the hero's buttons scroll away, steps aside where the page already offers both actions
  const bar = document.querySelector("[data-leadbar]");
  const heroActions = document.querySelector(".hero__actions");
  if (bar && heroActions && "IntersectionObserver" in window) {
    let pastHero = false;
    const onScreen = new Set();
    const sync = () => bar.classList.toggle("is-visible", pastHero && onScreen.size === 0);
    new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      sync();
    }).observe(heroActions);
    const groups = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) onScreen.add(e.target); else onScreen.delete(e.target); });
      sync();
    });
    document.querySelectorAll(".how__actions, .cta__actions").forEach((g) => groups.observe(g));
  } else if (bar) {
    bar.classList.add("is-visible");
  }

  // Lead tracking hook: every call / design link carries data-lead="<action>-<placement>".
  // Wire this to the site's analytics (GA4, Meta pixel) so calls and van designs can be attributed.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lead]");
    if (!a) return;
    const [action, ...where] = a.dataset.lead.split("-");
    const placement = where.join("-");
    if (typeof window.gtag === "function") {
      window.gtag("event", action === "call" ? "phone_call_click" : "design_van_click", { placement });
    }
    (window.dataLayer = window.dataLayer || []).push({ event: "lead_click", lead_action: action, lead_placement: placement });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
