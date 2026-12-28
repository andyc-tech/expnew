// Van builder. Only offers combinations that exist among the 15 live builds. Design preview: nothing is sent.
{
  const { vans, site, photos } = window.BUILD;
  const $ = (id) => document.getElementById(id);
  const roofName = (b, r) => ({ low: b === "sprinter" ? "Low roof" : "Low top", raised: "Raised roof", medium: "Medium roof", high: "High roof", "": "Quoted with your build" })[r];
  const roofNote = { low: "Easier to garage", raised: "More headroom", medium: "Ford factory roof", high: "Most headroom" };
  const fields = ["f-name", "f-phone", "f-email", "f-zip"];
  let s = { base: "chevy", seats: "7", roof: "raised", color: "Silver Ice Metallic", opts: [] };

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // Keep the choices valid after a change further up
  const fix = () => {
    const v = vans[s.base] || vans[s.base = "chevy"];
    if (!v.seats[s.seats]) s.seats = "7";
    if (!v.seats[s.seats].includes(s.roof)) s.roof = v.seats[s.seats].at(-1);
    if (!v.colors.some(([n]) => n === s.color)) s.color = photos[s.base][0][3][0];
    const all = v.opts.flatMap(([, o]) => o);
    s.opts = s.opts.filter((o) => all.includes(o));
  };
  const radio = (n, val, title, small, i) => `<label class="opt"><input type="radio" id="${n}-${i}" name="${n}" value="${esc(val)}" ${s[n] === val ? "checked" : ""}><span>${esc(title)}${small ? `<small>${esc(small)}</small>` : ""}</span></label>`;
  const step = (id, title, body) => `<fieldset class="step" id="step-${id}"><legend>${title}</legend>${body}</fieldset>`;

  const draw = () => {
    fix();
    const v = vans[s.base], had = document.activeElement?.id;
    $("steps").innerHTML =
      step("base", "Built on", `<div class="row">${Object.entries(vans).map(([k, x], i) => radio("base", k, x.name, x.car, i)).join("")}</div>`) +
      step("seats", "Seats", `<div class="row">${Object.keys(v.seats).map((n, i) => radio("seats", n, n, "", i)).join("")}</div>`) +
      step("roof", "Roof", `<div class="row">${v.seats[s.seats].map((r, i) => radio("roof", r, roofName(s.base, r), roofNote[r], i)).join("")}</div>`) +
      step("color", "Color", `<div class="sw">${v.colors.map(([n, c], i) => `<label title="${esc(n)}"><input type="radio" id="color-${i}" name="color" value="${esc(n)}" aria-label="${esc(n)}" ${s.color === n ? "checked" : ""}><i style="--c:${c}"></i></label>`).join("")}</div><output>${esc(s.color)}</output>`) +
      step("opts", "Options", v.opts.map(([g, list], j) => `<h3>${g}</h3><div class="checks">${list.map((o, i) => `<label class="opt"><input type="checkbox" id="o-${j}-${i}" name="opts" value="${esc(o)}" ${s.opts.includes(o) ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div>`).join(""));
    if (had) $(had)?.focus({ preventScroll: true });
    show();
  };

  const show = () => {
    const v = vans[s.base], all = photos[s.base];
    // Closest real photo: right roof and color, then color, then roof
    const score = ([, roof, , colors]) => (colors.includes(s.color) ? 2 : 0) + (roof === s.roof ? 1 : 0);
    const [file, roof, words, colors] = all.reduce((a, b) => (score(b) > score(a) ? b : a));
    const hit = colors.includes(s.color), roofHit = !s.roof || roof === s.roof;
    if (!$("shot").src.endsWith(`/${file}.webp`)) $("shot").src = `img/vans/${file}.webp`;
    $("shot").alt = `Explorer ${v.name} in ${words}, ${roofName(s.base, roof).toLowerCase()}`;
    const title = `${v.name}, ${s.seats} passenger`;
    $("vname").textContent = title;
    $("vnote").textContent = hit && roofHit ? `${s.color}, ${roofName(s.base, roof).toLowerCase()}` : `Closest photo: ${words}, ${roofName(s.base, roof).toLowerCase()}. You chose ${[!hit && s.color, !roofHit && s.roof && roofName(s.base, s.roof).toLowerCase()].filter(Boolean).join(", ") || s.color}.`;
    $("barname").textContent = title;
    $("sumlist").innerHTML = [["Van", title], ["Roof", roofName(s.base, s.roof)], ["Color", s.color], ["Options", s.opts.join(", ") || "None picked yet"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("");
    $("full").href = site[`${s.base}-${s.seats}-${s.roof}`];
    document.querySelector("#step-color output").textContent = s.color;
  };

  $("steps").addEventListener("change", ({ target: t }) => {
    if (t.name === "opts") { s.opts = [...document.querySelectorAll("[name=opts]:checked")].map((o) => o.value); show(); }
    else { s[t.name] = t.value; t.name === "color" ? show() : draw(); }
    save();
  });

  // build.html#ford-9-low opens that build
  const fromHash = () => {
    const [base, seats, roof] = location.hash.slice(1).split("-");
    if (vans[base]) { Object.assign(s, { base, seats, roof }); return true; }
  };
  addEventListener("hashchange", () => { if (fromHash()) draw(); });

  $("cfg").addEventListener("input", (e) => { if (fields.includes(e.target.id)) save(); });
  $("cfg").addEventListener("submit", (e) => {
    e.preventDefault(); $("done").hidden = true;
    if (!checkForm($("cfg"), $("err"))) return;
    fields.forEach((f) => { $(f).value = ""; }); save();
    $("done").hidden = false;
    $("done").textContent = "This is a design preview, so nothing was sent. On the finished site, your build goes to a regional expert.";
  });

  // Phone bar steps aside once the summary is on screen
  const bar = document.querySelector(".cfgbar");
  const near = new IntersectionObserver(([e]) => bar.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top < 0));
  near.observe($("summary"));

  // Keep choices and typed fields when a new version reloads the page
  const hot = window.claude?.hot;
  const save = () => hot?.snapshot?.(() => ({ s, f: fields.map((f) => $(f).value) }));
  const start = (d) => {
    if (d?.s) { s = { ...s, ...d.s }; fields.forEach((f, i) => { $(f).value = d.f?.[i] || ""; }); } else fromHash();
    draw();
  };
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
