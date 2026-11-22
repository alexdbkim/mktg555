/* ==========================================================================
   Rendering — no need to edit below.
   ========================================================================== */
const $ = (id) => document.getElementById(id);
const weights = {};
let selectedId = null;
let ssOn = true;

function resetWeights() { STRATEGY.criteria.forEach(c => weights[c.id] = c.weight); }

function scoreOf(seg) {
  let total = 0, wsum = 0;
  STRATEGY.criteria.forEach(c => { total += weights[c.id] * seg.scores[c.id].s; wsum += weights[c.id]; });
  return wsum ? total / wsum : 0;
}

function failures(seg) {
  return STRATEGY.criteria.filter(c => c.showstopper && seg.scores[c.id].s <= STRATEGY.showstopperFloor);
}

function ranked() {
  return STRATEGY.segments.map(s => {
    const fails = failures(s);
    return { seg: s, score: scoreOf(s), fails, out: ssOn && fails.length > 0 };
  }).sort((a, b) => (a.out - b.out) || (b.score - a.score));
}

function esc(t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

function wrapText(text, max) {
  const words = text.split(" "); const lines = []; let line = "";
  words.forEach(w => { if ((line + " " + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += " " + w; });
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function drawAlley() {
  const svg = $("alley");
  const r = ranked();
  const live = r.filter(x => !x.out), out = r.filter(x => x.out);
  const css = getComputedStyle(document.documentElement);
  const col = (v) => css.getPropertyValue(v).trim();
  let h = "";
  h += `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${col("--muted")}"/></marker></defs>`;
  h += `<rect x="0" y="0" width="190" height="400" rx="10" fill="${col("--surface-2")}"/>`;
  h += `<text x="95" y="26" text-anchor="middle" font-size="12" fill="${col("--muted")}" font-weight="600">EARLY MARKET</text>`;
  h += `<rect x="205" y="0" width="58" height="400" fill="${col("--chasm")}" opacity="0.9"/>`;
  h += `<text x="234" y="200" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="700" letter-spacing="3" transform="rotate(-90 234 200)">THE CHASM</text>`;
  h += `<text x="450" y="26" text-anchor="middle" font-size="12" fill="${col("--muted")}" font-weight="600">MAINSTREAM (PRAGMATISTS)</text>`;
  STRATEGY.earlyMarket.forEach((e, i) => {
    const y = 120 + i * 130;
    h += `<circle cx="95" cy="${y}" r="26" fill="${col("--won")}" opacity="0.55"/>`;
    wrapText(e.name, 22).forEach((ln, j) => {
      h += `<text x="95" y="${y + 44 + j * 14}" text-anchor="middle" font-size="11" fill="${col("--muted")}">${esc(ln)}</text>`;
    });
  });
  const slots = [[330, 170], [440, 100], [440, 240], [550, 170]];
  const arrow = (a, b) => {
    const [x1, y1] = slots[a], [x2, y2] = slots[b];
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), k = 36 / d;
    return `<line x1="${x1 + dx * k}" y1="${y1 + dy * k}" x2="${x2 - dx * k}" y2="${y2 - dy * k}" stroke="${col("--muted")}" stroke-opacity="0.5" stroke-width="2" marker-end="url(#ah)"/>`;
  };
  if (live.length) h += `<path d="M190 170 C 200 170, 270 170, 292 170" stroke="${col("--accent")}" stroke-width="2.5" fill="none" stroke-dasharray="5 4" marker-end="url(#ah)"/>`;
  [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b]) => { if (b < live.length) h += arrow(a, b); });
  // gutter for knocked-out pins
  if (out.length) {
    h += `<line x1="278" y1="338" x2="630" y2="338" stroke="${col("--border")}" stroke-dasharray="3 4"/>`;
    h += `<text x="285" y="356" font-size="11" fill="${col("--missing")}" font-weight="600">KNOCKED OUT BY A SHOWSTOPPER</text>`;
  }
  const pin = (item, x, y, kind) => {
    const sel = item.seg.id === selectedId;
    const fill = kind === "head" ? col("--accent") : kind === "out" ? "none" : col("--surface-2");
    const stroke = kind === "out" ? col("--missing") : sel ? col("--text") : col("--border");
    const tc = kind === "head" ? "#ffffff" : kind === "out" ? col("--missing") : col("--text");
    const rad = kind === "out" ? 20 : 32;
    let g = `<g class="pin" tabindex="0" role="button" aria-label="${esc(item.seg.name)}, score ${item.score.toFixed(2)}${kind === "out" ? ", eliminated" : ""}" data-id="${item.seg.id}">`;
    g += `<circle class="body" cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sel ? 3 : 1.5}" ${kind === "out" ? 'stroke-dasharray="4 3"' : ""}/>`;
    g += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${kind === "out" ? 13 : 15}" font-weight="700" fill="${tc}">${kind === "out" ? "✕" : item.score.toFixed(1)}</text>`;
    if (kind === "out") {
      g += `<text x="${x + 28}" y="${y + 4}" font-size="11" fill="${col("--text")}">${esc(item.seg.name)}</text>`;
    } else {
      wrapText(item.seg.name, 20).forEach((ln, j) => {
        g += `<text x="${x}" y="${y + 48 + j * 13}" text-anchor="middle" font-size="11" fill="${col("--text")}">${esc(ln)}</text>`;
      });
    }
    return g + `</g>`;
  };
  live.forEach((item, i) => { if (i < slots.length) h += pin(item, slots[i][0], slots[i][1], i === 0 ? "head" : "pin"); });
  out.forEach((item, i) => { h += pin(item, 300 + (i % 2) * 180, 382, "out"); });
  if (!live.length) h += `<text x="450" y="180" text-anchor="middle" font-size="13" fill="${col("--missing")}" font-weight="600">No segment passes the showstoppers.</text><text x="450" y="198" text-anchor="middle" font-size="12" fill="${col("--muted")}">Moore: do not attempt the crossing yet.</text>`;
  svg.innerHTML = h;
  svg.querySelectorAll(".pin").forEach(p => {
    p.addEventListener("click", () => select(p.dataset.id));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(p.dataset.id); } });
  });
}

function drawRank() {
  const r = ranked();
  $("rank").innerHTML = r.map((it, i) => `
    <li data-id="${it.seg.id}" class="${it.out ? "out" : ""}">
      <span class="num">${it.out ? "✕" : i + 1}</span>
      <span class="name">${esc(it.seg.name)}</span>
      <span class="score">${it.score.toFixed(2)}</span>
      <span></span><span class="bar"><i style="width:${(it.score / 5) * 100}%"></i></span><span></span>
      ${it.out ? `<span></span><span class="why">Out: fails ${it.fails.map(c => c.label.toLowerCase()).join(", ")}</span>` : ""}
    </li>`).join("");
  $("rank").querySelectorAll("li").forEach(li => li.addEventListener("click", () => select(li.dataset.id)));
  const live = r.filter(x => !x.out);
  const rec = STRATEGY.segments.find(s => s.id === STRATEGY.recommendation.segmentId);
  const el = $("holds");
  if (!live.length) { el.className = "holds flip"; el.textContent = "No segment survives the showstoppers at these settings."; }
  else if (live[0].seg.id === rec.id) { el.className = "holds ok"; el.textContent = `Holds at these weights: ${rec.name} is still the head pin.`; }
  else {
    const recOut = r.find(x => x.seg.id === rec.id).out;
    el.className = "holds flip";
    el.textContent = recOut
      ? `${rec.name} is knocked out by a showstopper; ${live[0].seg.name} becomes the head pin.`
      : `Flips at these weights: ${live[0].seg.name} overtakes ${rec.name}. What would you have to believe for that to be right?`;
  }
}

function select(id) {
  selectedId = id;
  const seg = STRATEGY.segments.find(s => s.id === id);
  const fails = failures(seg);
  const statusLabel = { has: "ONT has", partner: "Partner", missing: "Missing" };
  const rows = STRATEGY.criteria.map(c => {
    const sc = seg.scores[c.id];
    const fail = c.showstopper && sc.s <= STRATEGY.showstopperFloor;
    return `<tr class="${fail ? "fail" : ""}"><td title="${esc(c.help)}">${esc(c.label)}${c.showstopper ? '<span class="ss">showstopper</span>' : ""}</td><td class="s">${sc.s} / 5</td><td>${esc(sc.note)}${sc.src ? ` <span class="muted">[${esc(sc.src)}]</span>` : ""}</td><td><span class="tag ${sc.tag}">${sc.tag}</span></td></tr>`;
  }).join("");
  const p = seg.position;
  $("detail").innerHTML = `
    <h2>${esc(seg.name)}</h2>
    ${fails.length ? `<p class="outbox">Fails the showstopper test on ${fails.map(c => esc(c.label.toLowerCase())).join(" and ")}${ssOn ? "; eliminated." : " (rule currently off)."}</p>` : ""}
    <p style="margin:0 0 12px;font-size:14px">${esc(seg.job)}</p>
    <dl class="roles">
      <dt>End user</dt><dd>${esc(seg.roles.user)}</dd>
      <dt>Technical buyer</dt><dd>${esc(seg.roles.technical)}</dd>
      <dt>Economic buyer</dt><dd>${esc(seg.roles.economic)}</dd>
      <dt>Does today</dt><dd>${esc(seg.alternative)}</dd>
    </dl>
    <h3>Moore's checklist</h3>
    <div class="table-scroll"><table><thead><tr><th>Criterion</th><th>Score</th><th>Why</th><th>Basis</th></tr></thead><tbody>${rows}</tbody></table></div>
    <h3>Whole-product gaps</h3>
    ${seg.gaps.map(g => `<div class="gap"><b class="${g.status}">${statusLabel[g.status]}</b><span>${esc(g.item)}</span></div>`).join("")}
    <h3>Positioning (Moore's formula)</h3>
    <p class="position">For <b>${esc(p.target)}</b> who ${esc(p.need)}, ONT offers <b>${esc(p.category)}</b> that ${esc(p.benefit)}. Unlike <b>${esc(p.alternative)}</b>, ${esc(p.difference)}.</p>
    <h3>Would help knock over</h3>
    <p style="margin:0;font-size:13px">${seg.unlocks.length ? seg.unlocks.map(u => `${esc(u.name)} <span class="muted">(via ${esc(u.via)})</span>`).join("<br>") : '<span class="muted">Nothing obvious; a dead-end pin.</span>'}</p>`;
  drawAlley();
}

function drawSliders() {
  $("sliders").innerHTML = STRATEGY.criteria.map(c => `
    <label title="${esc(c.help)}"><span>${esc(c.label)}${c.showstopper ? '<span class="ss">showstopper</span>' : ""}</span><span class="val" id="v-${c.id}">${weights[c.id]}</span>
      <input type="range" min="0" max="5" step="1" value="${weights[c.id]}" data-id="${c.id}" aria-label="Weight for ${esc(c.label)}">
    </label>`).join("");
  $("sliders").querySelectorAll("input").forEach(inp => inp.addEventListener("input", () => {
    weights[inp.dataset.id] = +inp.value; $("v-" + inp.dataset.id).textContent = inp.value;
    redraw();
  }));
}

function drawStatic() {
  $("title").textContent = STRATEGY.title;
  $("subtitle").textContent = STRATEGY.subtitle;
  $("call").textContent = STRATEGY.recommendation.call;
  $("floorTxt").textContent = STRATEGY.showstopperFloor;
  $("firstMove").textContent = STRATEGY.firstMove;
  $("killCriteria").innerHTML = STRATEGY.killCriteria.map(k => `<li>${esc(k)}</li>`).join("");
  $("ignored").innerHTML = STRATEGY.ignored.map(k => `<li>${esc(k)}</li>`).join("");
  $("sources").innerHTML = STRATEGY.sources.map(s =>
    `<li><strong>${esc(s.id)}</strong> ${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>` : esc(s.label)} <span class="muted">(${esc(s.date)})</span></li>`).join("");
}

function redraw() { drawRank(); if (selectedId) select(selectedId); else drawAlley(); }

