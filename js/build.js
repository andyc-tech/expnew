// Van builder. Seat count sets the length, and only roofs that exist for it are offered. Design preview: nothing is sent.
{
  const vans = window.BUILD, $ = (id) => document.getElementById(id);
  const fields = ["f-name", "f-reach", "f-zip"], LONGEST = 24.2;
  const feet = (t) => { const [f, i = 0] = t.match(/\d+/g).map(Number); return f + i / 12; };
  // want is what the visitor asked for; s is the closest van that exists. Switching back brings the first choice back.
  let want = { base: "chevy", seats: "7", roof: "raised", color: "Silver Ice Metallic", ups: [] }, s = { ...want };

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const roofs = () => vans[s.base].seats[s.seats];
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hexOf = (n) => Object.values(vans).flatMap((v) => v.colors).find(([c]) => c === n)?.[1] || "#b9bcc0";
  const nearest = (list, n) => { const a = rgb(hexOf(n)), far = ([, h]) => rgb(h).reduce((t, x, i) => t + (x - a[i]) ** 2, 0); return [...list].sort((x, y) => far(x) - far(y))[0][0]; };
  // The TV depends on headroom: a wall screen needs the taller roof
  const upgrades = () => vans[s.base].ups.map(([n, d]) => (n === "tv" ? ["Rear TV", s.roof === "low" && s.base !== "sprinter" ? "15-inch, folds down. Taller roofs fit a 32-inch" : "32-inch screen"] : [n, d]));
  const fix = () => {
    if (!vans[want.base]) want.base = "chevy";
    const v = vans[want.base];
    s = { ...want };
    if (!v.seats[s.seats]) s.seats = v.seats[9] && s.seats === "11" ? "9" : "7";
    if (s.roof === "medium") s.roof = "factory";
    if (!roofs()[s.roof]) s.roof = ["raised", "high", "factory"].find((r) => roofs()[r]);
    if (!v.colors.some(([n]) => n === s.color)) s.color = nearest(v.colors, s.color);
    s.ups = upgrades().map(([n]) => n).filter((n) => want.ups.includes(n));
  };
  const pick = (n, val, title, small, i, type = "radio", on = s[n] === val) => `<label class="opt"><input type="${type}" id="${n}-${i}" name="${n}" value="${esc(val)}" ${on ? "checked" : ""}><span>${esc(title)}${small ? `<small>${esc(small)}</small>` : ""}</span></label>`;
  const step = (id, title, body) => `<fieldset class="step" id="step-${id}"><legend>${title}</legend>${body}</fieldset>`;

  const draw = () => {
    fix();
    const v = vans[s.base], had = document.activeElement?.id;
    const len = (n) => (v.seats[n][s.roof] || Object.values(v.seats[n]).at(-1))[1];
    $("steps").innerHTML =
      step("base", "Make", `<div class="row">${Object.entries(vans).map(([k, x], i) => pick("base", k, x.make || x.name, x.car, i)).join("")}</div>`) +
      step("seats", "Seats", `<div class="row three">${["7", "9", "11"].map((n, i) => pick("seats", n, n, v.seats[n] ? len(n) + " long" : "Ford or Sprinter", i)).join("")}</div><p class="cap">Need 8 seats? Choose 9.</p>`) +
      step("roof", "Roof", `<div class="row one">${Object.keys(roofs()).map((r, i) => pick("roof", r, v.roofs[r][0], roofs()[r][2] || v.roofs[r][1], i)).join("")}</div>`) +
      step("color", "Color", `<div class="sw">${v.colors.map(([n, c], i) => `<label title="${esc(n)}"><input type="radio" id="color-${i}" name="color" value="${esc(n)}" aria-label="${esc(n)}" ${s.color === n ? "checked" : ""}><i style="--c:${c}"></i></label>`).join("")}</div><output>${esc(s.color)}</output>${v.more ? `<p class="cap">${v.more}</p>` : ""}`) +
      step("ups", "Popular upgrades", `<p class="cap">Every one already has ${esc(v.has)}. Add any of these, or skip ahead.</p><div class="row two">${upgrades().map(([n, d], i) => pick("ups", n, n, d, i, "checkbox", s.ups.includes(n))).join("")}</div>`);
    if (had) $(had)?.focus({ preventScroll: true });
    show();
  };

  const show = () => {
    const v = vans[s.base], [cut, length] = roofs()[s.roof], c = v.colors.findIndex(([n]) => n === s.color);
    const src = `img/build/${s.base}-${cut}-${s.roof}-${c}.webp`, title = `${v.name}, ${s.seats} passenger`;
    if ($("shot").getAttribute("src") !== src) $("shot").src = src;
    $("shot").alt = `Explorer ${title}, ${v.roofs[s.roof][0].toLowerCase()}, ${s.color}`;
    $("vname").textContent = title;
    $("vnote").textContent = `${length} long, ${v.roofs[s.roof][0]}`;
    $("rule").style.width = `${(feet(length) / LONGEST) * 100}%`;
    // Ticks show where each seat count of this van ends, so the lengths can be compared
    const ends = {};
    Object.entries(v.seats).forEach(([n, r]) => { const l = (r[s.roof] || Object.values(r).at(-1))[1]; const k = Object.keys(ends).find((e) => Math.abs(feet(e) - feet(l)) < 0.5) || l; (ends[k] ||= []).push(n); });
    $("ticks").innerHTML = Object.entries(ends).map(([l, n]) => `<b style="left:${(feet(l) / LONGEST) * 100}%"${n.includes(s.seats) ? ' class="on"' : ""}>${n.join(", ")}</b>`).join("");
    $("sumlist").innerHTML = [["Van", title], ["Length", length], ["Roof", v.roofs[s.roof][0]], ["Color", s.color], ["Upgrades", s.ups.join(", ") || "None yet"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("");
    document.querySelector("#step-color output").textContent = s.color;
  };

  $("steps").addEventListener("change", ({ target: t }) => {
    const was = { ...s };
    $("chg").textContent = "";
    if (t.name === "ups") {
      const shown = upgrades().map(([n]) => n);
      want.ups = [...want.ups.filter((n) => !shown.includes(n)), ...[...document.querySelectorAll("[name=ups]:checked")].map((o) => o.value)];
      s.ups = shown.filter((n) => want.ups.includes(n)); show();
    } else {
      want[t.name] = t.value;
      if (t.name === "color") { s.color = t.value; show(); save(); return; }
      if (t.name === "seats" && !vans[want.base].seats[t.value]) want.base = "ford";
      draw();
      // Say what else moved
      const v = vans[s.base], moved = [];
      if (t.name === "seats" && s.base !== was.base) moved.push(v.name);
      if (t.name === "base" && s.seats !== was.seats) moved.push(`${s.seats} seats${want.seats === "11" && s.seats !== "11" ? ", the most in this van" : ""}`);
      if (t.name !== "roof" && s.roof !== was.roof) moved.push(v.roofs[s.roof][0].toLowerCase());
      if (s.color !== was.color) moved.push(s.color);
      const lost = was.ups.filter((n) => !s.ups.includes(n));
      if (lost.length) moved.push(`without ${lost.join(", ").toLowerCase()}`);
      if (moved.length) $("chg").textContent = `Also changed to: ${moved.join(", ")}.`;
    }
    save();
  });

  // build.html#ford-9-low opens that build
  const fromHash = () => {
    const [base, seats, roof] = location.hash.slice(1).split("-");
    if (vans[base]) Object.assign(want, { base, seats: seats || want.seats, roof: roof || want.roof });
    return !!vans[base];
  };
  addEventListener("hashchange", () => { if (fromHash()) draw(); });

  $("cfg").addEventListener("input", (e) => { if (fields.includes(e.target.id)) save(); });
  $("cfg").addEventListener("submit", (e) => {
    e.preventDefault(); $("done").hidden = true;
    if (!checkForm($("cfg"), $("err"))) return;
    fields.forEach((f) => { $(f).value = ""; }); save();
    $("done").hidden = false;
    $("done").textContent = "This is a design preview, so nothing was sent. On the finished site, your van goes to a specialist, who gets back to you within one business day.";
  });

  // On a phone the picture and the bottom bar step aside for the form
  const view = document.querySelector(".cfg__view"), bar = document.querySelector(".cfgbar");
  const aside = (el, line) => new IntersectionObserver(([e]) => el.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: line });
  aside(view, "0px 0px -45% 0px").observe($("summary"));
  aside(bar, "0px 0px -15% 0px").observe($("send"));

  // Keep choices and typed fields when a new version reloads the page
  const hot = window.claude?.hot;
  const save = () => hot?.snapshot?.(() => ({ s: want, f: fields.map((f) => $(f).value) }));
  const start = (d) => {
    if (d?.s) { want = { ...want, ...d.s, ups: d.s.ups || [] }; if (d.f?.length === fields.length) fields.forEach((f, i) => { $(f).value = d.f[i] || ""; }); } else fromHash();
    draw();
  };
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
