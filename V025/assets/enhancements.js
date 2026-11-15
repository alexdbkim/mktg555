const EXT = { init: [], onSelect: [], onRank: [], onStatic: [] };
const ENGINE = { select, drawRank, drawStatic };
select = function (id) {
  if (!STRATEGY.segments.some(s => s.id === id)) return;
  ENGINE.select(id);
  EXT.onSelect.forEach(fn => fn(STRATEGY.segments.find(s => s.id === id)));
};
drawRank = function () { ENGINE.drawRank(); EXT.onRank.forEach(fn => fn()); };
drawStatic = function () { ENGINE.drawStatic(); EXT.onStatic.forEach(fn => fn()); };
function panel(id, title, intro, before) {
  if ($(id)) return $(id);
  const node = document.createElement("section");
  node.id = id;
  node.className = "card feature-panel";
  node.innerHTML = `<p class="eyebrow">Strategy workbench</p><h2>${esc(title)}</h2><p class="intro">${esc(intro)}</p>`;
  const target = before ? $(before) : document.querySelector(".portfolio");
  target.parentNode.insertBefore(node, target);
  return node;
}
function safeURL(value) {
  if (typeof value !== "string") return "";
  if (/^https:\/\//i.test(value)) {
    try { const u = new URL(value); return u.username || u.password ? "" : u.href; }
    catch { return ""; }
  }
  return /^agent_sources\/[\w.-]+\.md$/.test(value) ? value : "";
}
function sourceLink(id) {
  const source = STRATEGY.sources.find(s => s.id === id);
  if (!source) return `<span class="status-note">Unknown source ${esc(id)}</span>`;
  const url = safeURL(source.url);
  return url ? `<a href="${esc(url)}" target="_blank" rel="noopener">[${esc(id)}] ${esc(source.label)}</a>` : `<span>[${esc(id)}] ${esc(source.label)} (pending)</span>`;
}
function refs(ids) { return (ids || []).map(sourceLink).join(" / "); }
function notice(target, text, kind = "") {
  target.textContent = text;
  target.className = `notice ${kind}`;
  target.setAttribute("role", kind === "error" ? "alert" : "status");
}
function downloadJSON(name, data) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function readJSONFile(input, message, use) {
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    if (file.size > 2_000_000) { notice(message, "File is too large. Use a JSON file smaller than 2 MB.", "error"); return; }
    let text;
    try { text = await file.text(); }
    catch (error) { notice(message, `Could not read the local file: ${error.message}`, "error"); return; }
    let data;
    try { data = JSON.parse(text); }
    catch (error) { notice(message, `Invalid JSON: ${error.message}`, "error"); return; }
    use(data);
  });
}

(() => {
  if (STRATEGY.meta && STRATEGY.meta.status !== "illustrative") return;
  STRATEGY.recommendation.call = "Working hypothesis: start with institutional cores that have recurring demand for complete plasmid and selected long-read results. Test whether local service fit, recurring volume and implementation readiness justify ownership rather than outsourcing. Research-stage biopharma and epigenetics remain credible alternatives; no winner is established.";
  STRATEGY.firstMove = "First validate a recent purchase or outsourcing episode with a relevant core decision-maker. Establish who approved it, recurring demand, usable-result cost, integration barriers and the alternatives considered. A wider set of three to five conversations is proposed, not yet conducted.";
  STRATEGY.ignored = [
    "Clinical diagnosis and regulated GMP lot release: outside this research-use decision.",
    "Unsupported superiority, disruption, demand and chasm-crossing claims. Vendor descriptions can document an offering, not independently prove its value.",
    "Segments defined only by field, title, demographics or size, without a job and buying situation.",
    "Funding, press, shipment counts or technical novelty as proof of application-specific adoption.",
    "Market size as a substitute for a compelling reason to switch. Include current workflows and outsourcing."
  ];
  const core = STRATEGY.segments.find(s => s.id === "core");
  core.name = "Institutional sequencing cores";
  core.scores.reason.note = "One published core service is a useful example; recurring demand and Sanger displacement across other cores are unverified.";
  core.scores.target.note = "Core leadership may influence purchasing; the actual budget holder and approval chain need a recent purchasing episode.";
  core.scores.price.note = "Compare equivalent usable outputs and total workflow cost. Current local costs and volumes are unknown.";
  core.scores.compete.note = "Incumbent workflows, PacBio and outsourced results are credible alternatives; compare equivalent research questions and workflow versions.";
  core.position.need = "have recurring demand for complete plasmid and selected long-read results";
  core.position.benefit = "could offer a locally controlled service when an integrated workflow is available";
  core.position.difference = "local service fit may be valuable if it outweighs the ready-made outsourced result";
  core.unlocks = [{ name: "Epigenetics teams served by a core", via: "proposed application expansion; additional workflow validation needed" }];
  const bio = STRATEGY.segments.find(s => s.id === "biopharma");
  bio.name = "Research-stage biopharma teams";
  bio.roles.economic = "Department budget owner; exact approval path unverified";
  bio.scores.target.note = "The research team's purchasing authority is unresolved; regulated QA approval is not assumed.";
  bio.scores.whole.note = "Research analysis workflows exist, but local reporting, compute, turnaround and integration fit need validation.";
  bio.scores.compete.note = "PacBio's accuracy proposition and outsourced results require a job-specific comparison; no blanket accuracy leader is established here.";
  bio.scores.price.note = "Avoided downstream rework may be valuable; willingness to pay and actual costs are not measured.";
  bio.scores.next.note = "Another research construct application might be adjacent; regulated lot release is outside scope.";
  bio.gaps = [{ item: "Research construct analysis workflow", status: "has" }, { item: "Research reporting and local compute integration", status: "partner" }, { item: "Comparable research-team operating references", status: "missing" }];
  bio.position.target = "research-stage construct and vector teams";
  bio.position.need = "need a trustworthy construct result before a costly research step";
  bio.position.benefit = "could provide an interpretable in-house answer on a useful research timeline";
  bio.position.difference = "local control is a hypothesis to test against an outsourced usable result";
  bio.unlocks = [{ name: "Other research construct workflows", via: "proposed workflow reuse, not regulated release" }];
  const methyl = STRATEGY.segments.find(s => s.id === "methyl");
  methyl.scores.compete.note = "PacBio and conversion-based short-read methods are credible alternatives; compare the specific research question.";
  methyl.position.need = "need native or phased modification information for a specific research question";
  methyl.position.difference = "native long-range context may matter for this job; competitors also offer methylation information";
  methyl.unlocks = [{ name: "Another epigenetics team with the same job", via: "proposed relevant peer reference" }];
  const small = STRATEGY.segments.find(s => s.id === "small");
  small.scores.compete.note = "Outsourced usable results may remove the need to own a device; current price and turnaround require checking.";
  small.scores.partners.note = "ONT-powered services can be channels for ONT and alternatives to in-house instrument ownership.";
  STRATEGY.earlyMarket.forEach(s => { s.note = "Historical application example; not a market-wide adoption verdict."; });
  document.querySelector(".draft").innerHTML = "<strong>Research-use draft.</strong> This is a strategy hypothesis, not a final agent result. Scores, buyer roles, whole-product status and positioning are illustrative judgments. Purchasing evidence and the permission-based interview are still needed. Clinical diagnosis and GMP lot release are excluded.";
  document.querySelector(".call .label").textContent = "Saved working hypothesis";
  document.querySelector(".legend span").textContent = "Historical application examples";
  document.querySelector(".toggle strong").textContent = "Apply the project's showstopper convention.";
})();


(() => {
  STRATEGY.meta ||= { schemaVersion: 2, datasetId: "ONT-2026-11-14-draft", status: "illustrative", evidenceDate: "2026-11-14" };
  function validate(data) {
    const errors = [];
    const isObject = v => v !== null && typeof v === "object" && !Array.isArray(v);
    const text = (v, path) => { if (typeof v !== "string" || !v.trim()) errors.push(`${path}: nonempty text required`); };
    if (!isObject(data)) return ["Strategy must be an object."];
    if (data.meta?.schemaVersion !== 2) errors.push("meta.schemaVersion must be 2.");
    if (!["illustrative", "agent-draft", "refined"].includes(data.meta?.status)) errors.push("meta.status must be illustrative, agent-draft or refined.");
    text(data.meta?.datasetId, "meta.datasetId");
    for (const key of ["title", "subtitle", "firstMove"]) text(data[key], key);
    for (const key of ["criteria", "segments", "sources", "earlyMarket", "killCriteria", "ignored"])
      if (!Array.isArray(data[key])) errors.push(`${key}: array required`);
    if (errors.length) return errors;
    if (!data.criteria.length || !data.segments.length) errors.push("At least one criterion and segment are required.");
    const criterionIds = new Set(), segmentIds = new Set(), sourceIds = new Set();
    const id = (value, path, set) => {
      if (typeof value !== "string" || !/^[\w-]+$/.test(value)) errors.push(`${path}: safe ID required`);
      else if (set.has(value)) errors.push(`${path}: duplicate ID ${value}`);
      else set.add(value);
    };
    if (!Number.isFinite(data.showstopperFloor) || data.showstopperFloor < 1 || data.showstopperFloor > 5) errors.push("showstopperFloor must be 1-5.");
    for (const c of data.criteria) {
      if (!isObject(c)) { errors.push("Each criterion must be an object."); continue; }
      id(c.id, "criterion.id", criterionIds); text(c.label, `${c.id}.label`); text(c.help, `${c.id}.help`);
      if (typeof c.showstopper !== "boolean" || !Number.isInteger(c.weight) || c.weight < 0 || c.weight > 5) errors.push(`${c.id}: boolean gate and integer weight 0-5 required`);
    }
    for (const source of data.sources) {
      if (!isObject(source)) { errors.push("Each source must be an object."); continue; }
      id(source.id, "source.id", sourceIds); text(source.label, "source.label"); text(source.date, "source.date");
      if (typeof source.url !== "string" || (source.url && !safeURL(source.url))) errors.push(`${source.id}: URL must be HTTPS or a local agent_sources Markdown path`);
    }
    if (errors.length) return errors;
    for (const seg of data.segments) {
      if (!isObject(seg)) { errors.push("Each segment must be an object."); continue; }
      id(seg.id, "segment.id", segmentIds); text(seg.name, `${seg.id}.name`); text(seg.job, `${seg.id}.job`); text(seg.alternative, `${seg.id}.alternative`);
      for (const role of ["user", "technical", "economic"]) text(seg.roles?.[role], `${seg.id}.roles.${role}`);
      for (const c of data.criteria) {
        const value = seg.scores?.[c.id];
        if (!isObject(value)) { errors.push(`${seg.id}.${c.id}: score record required; use s:null for unknown`); continue; }
        if (value.s !== null && (!Number.isFinite(value.s) || value.s < 1 || value.s > 5)) errors.push(`${seg.id}.${c.id}: score must be 1-5 or null`);
        if (value.tag !== "assumption") errors.push(`${seg.id}.${c.id}: scores are judgments; tag must be assumption`);
        text(value.note, `${seg.id}.${c.id}.note`);
        if (value.src && !sourceIds.has(value.src)) errors.push(`${seg.id}.${c.id}: missing source ${value.src}`);
      }
      for (const key of ["target", "need", "category", "benefit", "alternative", "difference"]) text(seg.position?.[key], `${seg.id}.position.${key}`);
      if (!Array.isArray(seg.gaps) || !Array.isArray(seg.unlocks)) errors.push(`${seg.id}: gaps and unlocks arrays required`);
      else {
        seg.gaps.forEach(g => {
          if (!isObject(g) || !["has", "partner", "missing"].includes(g.status) || typeof g.item !== "string") errors.push(`${seg.id}: invalid whole-product gap`);
        });
        seg.unlocks.forEach(u => { if (!isObject(u) || typeof u.name !== "string" || typeof u.via !== "string") errors.push(`${seg.id}: invalid proposed adjacency`); });
      }
      if (seg.evidenceRefs && (!Array.isArray(seg.evidenceRefs) || seg.evidenceRefs.some(ref => !sourceIds.has(ref)))) errors.push(`${seg.id}: evidenceRefs must identify existing sources`);
    }
    if (!isObject(data.recommendation) || !segmentIds.has(data.recommendation.segmentId)) errors.push("recommendation.segmentId must identify an existing segment.");
    text(data.recommendation?.call, "recommendation.call");
    if (data.adjacencies !== undefined) {
      if (!Array.isArray(data.adjacencies)) errors.push("adjacencies must be an array.");
      else data.adjacencies.forEach(edge => {
        if (!isObject(edge) || !segmentIds.has(edge.from) || !segmentIds.has(edge.to)) { errors.push("Adjacency must reference existing segment IDs."); return; }
        for (const key of ["label", "leverage", "extra"]) text(edge[key], `adjacency.${key}`);
        if (!Array.isArray(edge.basis) || edge.basis.some(id => !sourceIds.has(id))) errors.push("Adjacency basis must reference existing sources.");
      });
    }
    data.earlyMarket.forEach(s => { text(s?.name, "earlyMarket.name"); text(s?.note, "earlyMarket.note"); });
    for (const key of ["killCriteria", "ignored"]) data[key].forEach(v => text(v, key));
    return errors;
  }
  EXT.validate = validate;
  EXT.init.push(() => {
    const node = panel("content-contract", "A stable, inspectable data contract", "Schema v2 preserves data-only agent updates. Scores remain judgments; null means unknown. The original checkpoint and HTML are untouched.");
    const issues = validate(STRATEGY);
    node.innerHTML += `<div class="notice ${issues.length ? "error" : ""}" id="contract-status" role="status">${issues.length ? esc(issues.join("; ")) : "Current strategy passes structural validation. This does not validate its market claims."}</div><details><summary>Agent handoff and required structure</summary><p>Populate the complete strategy object using <a href="assets/content-contract.json">the versioned JSON contract</a>. Keep every segment's job, roles, alternative, criteria, gaps and positioning. Use null for unknown numerical scores and cite the reason. Do not rewrite the renderer. After the interview, preserve the same schema and decision prompt so runs remain comparable.</p><p>Any adoption of this schema must be agreed before changing the draft agent instructions; this page does not silently amend the November 14 checkpoint.</p><button class="plain secondary" id="download-strategy" type="button">Download current strategy JSON</button></details>`;
    $("download-strategy").onclick = () => downloadJSON("ont-strategy-schema-v2.json", STRATEGY);
  });
})();


(() => {
  const records = [
    ["R1", "ONT customer adoption and integration priorities", "https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth", "Vendor statement", "Corporate priorities do not establish demand in a particular niche.", ["core", "biopharma", "methyl"]],
    ["R2", "Plasmidsaurus whole-plasmid service", "https://plasmidsaurus.com/plasmid", "Vendor offering", "Service availability does not establish current local cost or that every customer should outsource.", ["core", "biopharma", "small"]],
    ["R3", "Guelph plasmid and PCR amplicon service", "https://www.uoguelph.ca/aac/node/407", "Institutional service account", "One operating example is not prevalence, purchasing authority or economics across cores.", ["core"]],
    ["R4", "MinION research platform", "https://nanoporetech.com/products/sequence/minion", "Vendor offering", "Device characteristics are not evidence of segment demand or superiority.", ["core", "biopharma", "methyl", "small"]],
    ["R5", "Dorado modified-base calling", "https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/", "Vendor documentation", "A supported model does not ensure independent concordance, workflow acceptance or a suitable research result.", ["methyl", "core"]],
    ["R6", "EPI2ME clone-validation workflow", "https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/", "Vendor documentation", "Software availability is not a turnkey service; compute, configuration, reporting and integration still matter.", ["core", "biopharma"]],
    ["R7", "PacBio Vega and methylation proposition", "https://www.pacb.com/vega/", "Competitor vendor offering", "Competitor claims need application/version-matched comparison, not automatic equivalence or superiority.", ["core", "biopharma", "methyl"]],
    ["R9", "Illumina 5-base sequencing proposition", "https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html", "Competitor vendor offering", "Contests blanket methylation uniqueness, not every native or phased research requirement.", ["core", "methyl"]]
  ];
  records.forEach(([id, label, url, type, limitation, segments]) => {
    if (STRATEGY.sources.some(s => s.id === id)) return;
    STRATEGY.sources.push({
    id, label, url, type, limitation, segments, date: "cited in checkpoint 2026-11-14",
    verification: "Checkpoint reference; external claim not reverified in this design revision",
    supports: "Research context and questions only; not validation of a numerical score or buyer role."
    });
  });
  STRATEGY.sources.forEach(s => {
    s.type ||= s.id === "I1" ? "Interview pending" : "Research-note bundle";
    s.verification ||= s.id === "I1" ? "Not conducted" : "Compiled 2026-11-04; unverified and snippet-only material included";
    s.limitation ||= "A research lead is not an independently verified source or a market-wide finding.";
    s.supports ||= "Background research leads, not proof of the draft score.";
    s.segments ||= STRATEGY.segments.map(seg => seg.id);
  });
  const evidence = { core: ["R3", "R2", "R6", "R7"], biopharma: ["R6", "R2", "R7"], methyl: ["R5", "R7", "R9"], small: ["R2", "R4"] };
  STRATEGY.segments.forEach(seg => { seg.evidenceRefs ||= evidence[seg.id] || []; });
  EXT.onSelect.push(seg => {
    const node = document.createElement("div");
    node.className = "notice pending";
    node.innerHTML = `<strong>Draft judgments, not established buyer facts.</strong> Roles and approval paths are unverified. Whole-product labels describe proposed availability/ownership, not an independently checked integrated offer. Positioning and adjacent markets are proposals.<p class="status-note">Context to inspect: ${refs(seg.evidenceRefs)}. These sources do not validate every score or assertion above.</p>`;
    $("detail").insertBefore(node, $("detail").children[1] || null);
    $("detail").querySelectorAll("td .tag").forEach(tag => { tag.title = "A judgment even when supported by evidence; not a measured market score."; });
    $("detail").querySelectorAll(".gap b").forEach(b => {
      b.textContent = { has: "Proposed ONT", partner: "Owner to verify", missing: "Unresolved" }[b.className] || b.textContent;
    });
  });
  EXT.onStatic.push(() => {
    $("sources").innerHTML = STRATEGY.sources.map(s => `<li>${sourceLink(s.id)}<br><span class="status-note">${esc(s.type)} / ${esc(s.verification)}</span></li>`).join("");
  });
})();


(() => {
  const validScore = v => Number.isFinite(v) && v >= 1 && v <= 5;
  const format = v => Number.isFinite(v) ? v.toFixed(2) : "Unknown";
  function assess(seg) {
    const unknown = STRATEGY.criteria.filter(c => (c.showstopper || weights[c.id] > 0) && !validScore(seg.scores[c.id]?.s));
    const fails = STRATEGY.criteria.filter(c => c.showstopper && validScore(seg.scores[c.id]?.s) && seg.scores[c.id].s <= STRATEGY.showstopperFloor);
    return { unknown, fails, out: ssOn && fails.length > 0, pending: unknown.length > 0 };
  }
  EXT.assess = assess;
  scoreOf = function (seg) {
    const active = STRATEGY.criteria.filter(c => weights[c.id] > 0);
    if (!active.length || active.some(c => !validScore(seg.scores[c.id]?.s))) return null;
    return active.reduce((sum, c) => sum + weights[c.id] * seg.scores[c.id].s, 0) / active.reduce((sum, c) => sum + weights[c.id], 0);
  };
  failures = seg => assess(seg).fails;
  ranked = function () {
    return STRATEGY.segments.map(seg => ({ seg, score: scoreOf(seg), ...assess(seg) }))
      .sort((a, b) => (Number(a.out) * 2 + Number(a.pending) - Number(b.out) * 2 - Number(b.pending)) || ((b.score ?? -1) - (a.score ?? -1)) || a.seg.id.localeCompare(b.seg.id));
  };
  ENGINE.drawRank = function () {
    const rows = ranked();
    const usable = rows.filter(r => !r.out && !r.pending && r.score !== null);
    const leaders = usable.filter(r => Math.abs(r.score - usable[0].score) < 1e-9);
    $("rank").innerHTML = rows.map((r, i) => `<li data-id="${esc(r.seg.id)}" class="${r.out ? "out" : ""}"><span class="num">${r.out ? "X" : r.pending ? "?" : i + 1}</span><span class="name">${esc(r.seg.name)}</span><span class="score">${format(r.score)}</span><span></span><span class="bar"><i style="width:${r.score === null ? 0 : r.score * 20}%"></i></span><span></span>${r.out || r.pending ? `<span></span><span class="why">${r.out ? `Screened out: ${esc(r.fails.map(c => c.label).join(", "))}` : `Not assessed: ${esc(r.unknown.map(c => c.label).join(", "))}`}</span>` : ""}</li>`).join("");
    $("rank").querySelectorAll("li").forEach(li => li.onclick = () => select(li.dataset.id));
    const banner = $("holds");
    banner.className = "holds";
    const rec = STRATEGY.segments.find(s => s.id === STRATEGY.recommendation.segmentId);
    if (!rec) { banner.textContent = "Saved recommendation unavailable: its segment ID is not present."; banner.classList.add("flip"); }
    else if (Object.values(weights).every(w => w === 0)) banner.textContent = "No ranking: all weights are zero. Select at least one preference; this is not confirmation of the saved hypothesis.";
    else if (!usable.length) banner.textContent = "No assessable candidate survives. Unknown evidence is not neutral and cannot be converted into a winner.";
    else if (leaders.length > 1) banner.textContent = `Scenario tie: ${leaders.map(r => r.seg.name).join(" and ")}. No sole winner; the saved working hypothesis has not changed.`;
    else banner.textContent = `Illustrative scenario leader: ${usable[0].seg.name}${usable[0].seg.id === rec.id ? " (matches the saved hypothesis)" : " (differs from the saved hypothesis)"}. Scores are judgments, not evidence confidence; the saved first action is unchanged.`;
    if (!ssOn) banner.textContent += " Gates OFF: diagnostic comparison, not a screened recommendation.";
  };
  ENGINE.select = function (id) {
    selectedId = id;
    const seg = STRATEGY.segments.find(s => s.id === id);
    const status = assess(seg);
    $("detail").innerHTML = `<h2>${esc(seg.name)}</h2>${status.out || status.pending ? `<p class="outbox">${status.out ? "Screened out under the current project gate." : "Critical or weighted scores unknown; firm choice withheld."}</p>` : ""}<p>${esc(seg.job)}</p><dl class="roles"><dt>End user</dt><dd>${esc(seg.roles.user)}</dd><dt>Technical evaluator</dt><dd>${esc(seg.roles.technical)}</dd><dt>Economic buyer</dt><dd>${esc(seg.roles.economic)}</dd><dt>Current alternative</dt><dd>${esc(seg.alternative)}</dd></dl><h3>Decision criteria / judgments</h3><div class="table-scroll"><table><thead><tr><th>Criterion</th><th>Score</th><th>Reason / uncertainty</th><th>Basis</th></tr></thead><tbody>${STRATEGY.criteria.map(c => {
      const value = seg.scores[c.id];
      return `<tr><td>${esc(c.label)}${c.showstopper ? '<span class="ss">gate</span>' : ""}</td><td class="s">${validScore(value?.s) ? value.s + " / 5" : "Unknown"}</td><td>${esc(value?.note || "Missing assessment; do not substitute a neutral score.")}${value?.src ? `<br>${sourceLink(value.src)}` : ""}</td><td><span class="tag assumption">judgment</span></td></tr>`;
    }).join("")}</tbody></table></div><h3>Whole-product hypotheses</h3>${seg.gaps.map(g => `<div class="gap"><b class="${esc(g.status)}">${esc(g.status)}</b><span>${esc(g.item)}</span></div>`).join("")}<h3>Proposed positioning</h3><p class="position">For <b>${esc(seg.position.target)}</b> who ${esc(seg.position.need)}, ONT offers <b>${esc(seg.position.category)}</b> that ${esc(seg.position.benefit)}. Unlike <b>${esc(seg.position.alternative)}</b>, ${esc(seg.position.difference)}.</p><h3>Proposed next opportunity</h3><p>${seg.unlocks.length ? seg.unlocks.map(u => `${esc(u.name)} / ${esc(u.via)}`).join("<br>") : "No justified adjacency established."}</p>`;
    drawAlley();
  };
  drawAlley = function () {
    const rows = ranked();
    const focused = document.activeElement?.closest("#alley .pin")?.dataset.id;
    const height = Math.max(430, 110 + Math.ceil(rows.length / 2) * 140);
    $("alley").setAttribute("viewBox", `0 0 640 ${height}`);
    let markup = `<rect x="0" y="0" width="180" height="${height}" rx="3" fill="#f2f7f9"/><text x="90" y="26" text-anchor="middle" font-size="10" fill="#52636b">HISTORICAL APPLICATIONS</text><rect x="195" y="0" width="45" height="${height}" fill="#014366"/><text x="220" y="${height / 2}" text-anchor="middle" transform="rotate(-90 220 ${height / 2})" font-size="11" fill="white" letter-spacing="2">THE CHASM</text><text x="438" y="26" text-anchor="middle" font-size="10" fill="#52636b">ILLUSTRATIVE CANDIDATE SCORES</text>`;
    STRATEGY.earlyMarket.forEach((item, i) => {
      const y = 105 + i * 140;
      markup += `<circle cx="90" cy="${y}" r="23" fill="#82979f" opacity=".45"/>`;
      wrapText(item.name, 23).forEach((line, j) => { markup += `<text x="90" y="${y + 39 + j * 14}" font-size="10" text-anchor="middle" fill="#52636b">${esc(line)}</text>`; });
    });
    rows.forEach((item, i) => {
      const x = 340 + (i % 2) * 195, y = 105 + Math.floor(i / 2) * 150;
      const active = item.seg.id === selectedId;
      const fill = item.out || item.pending ? "#fff" : active ? "#007fa8" : "#f2f7f9";
      markup += `<g class="pin" role="button" tabindex="0" data-id="${esc(item.seg.id)}" aria-pressed="${active}" aria-label="${esc(item.seg.name)}; ${item.out ? "screened out" : item.pending ? "not assessed" : item.score === null ? "no ranking" : format(item.score) + " illustrative score"}"><circle class="body" cx="${x}" cy="${y}" r="34" fill="${fill}" stroke="${item.out ? "#a52d36" : active ? "#014366" : "#9db8c4"}" stroke-width="${active ? 3 : 1.5}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${active && !item.out && !item.pending ? "#fff" : "#162c36"}">${item.out ? "X" : item.pending || item.score === null ? "?" : item.score.toFixed(1)}</text>`;
      wrapText(item.seg.name, 23).forEach((line, j) => { markup += `<text x="${x}" y="${y + 51 + j * 13}" font-size="10" text-anchor="middle" fill="#162c36">${esc(line)}</text>`; });
      markup += "</g>";
    });
    $("alley").innerHTML = markup;
    $("alley").querySelectorAll(".pin").forEach(pin => {
      pin.onclick = () => select(pin.dataset.id);
      pin.onkeydown = event => { if (["Enter", " "].includes(event.key)) { event.preventDefault(); select(pin.dataset.id); } };
    });
    if (focused) $("alley").querySelector(`[data-id="${focused}"]`)?.focus({ preventScroll: true });
  };
  document.querySelector(".legend").innerHTML = '<span style="--c:#82979f">Historical examples</span><span style="--c:#007fa8">Selected candidate</span><span style="--c:#fff;--b:#a52d36">X: screened out</span><span style="--c:#f2f7f9">?: unassessed / no ranking</span>';
  $("alley").nextElementSibling.nextElementSibling.textContent = "Select a candidate to inspect its hypothesis. Rank is not an expansion pathway.";
  EXT.init.push(() => {
    const reset = document.createElement("button"); reset.type = "button"; reset.className = "plain secondary"; reset.id = "reset-scenario"; reset.textContent = "Reset entire scenario";
    $("reset").textContent = "Reset weights only";
    $("reset").insertAdjacentElement("afterend", reset);
    reset.onclick = () => { ssOn = true; $("ssRule").checked = true; resetWeights(); drawSliders(); redraw(); };
  });
})();


(() => {
  const skip = document.createElement("a"); skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to strategy";
  document.body.prepend(skip); $("main").tabIndex = -1; $("alley").setAttribute("role", "group"); $("alley").setAttribute("aria-label", "Selectable research-use candidates; illustrative scores, not an expansion graph");
  $("detail").removeAttribute("aria-live");
  const live = document.createElement("div"); live.id = "selection-announcement"; live.className = "sr-only"; live.setAttribute("role", "status"); live.setAttribute("aria-live", "polite"); document.body.append(live);
  let previous = null;
  EXT.onSelect.push(seg => {
    if (seg.id !== previous) $("selection-announcement").textContent = `${seg.name} selected. Draft details updated.`;
    previous = seg.id;
    $("rank").querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.id === seg.id)));
  });
  EXT.onRank.push(() => {
    $("rank").querySelectorAll("li").forEach(li => {
      li.onclick = null;
      const button = document.createElement("button"); button.type = "button"; button.className = "rank-button"; button.dataset.id = li.dataset.id;
      button.innerHTML = li.innerHTML; li.replaceChildren(button); button.setAttribute("aria-pressed", String(button.dataset.id === selectedId));
      button.onclick = () => select(button.dataset.id);
    });
  });
  const draw = drawSliders;
  drawSliders = () => {
    draw();
    $("sliders").querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const criterion = STRATEGY.criteria.find(c => c.id === input.dataset.id);
      const help = document.createElement("span"); help.id = `help-${criterion.id}`; help.className = "criterion-help"; help.textContent = criterion.help;
      label.append(help); label.removeAttribute("title"); input.setAttribute("aria-describedby", help.id);
    });
  };
  EXT.init.push(() => {
    const label = document.createElement("label"); label.className = "mobile-segment-label"; label.textContent = "Choose a candidate";
    const selectBox = document.createElement("select"); selectBox.id = "segment-picker";
    selectBox.innerHTML = STRATEGY.segments.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join(""); selectBox.value = selectedId;
    label.append(selectBox); $("alley").parentNode.insertBefore(label, $("alley"));
    selectBox.onchange = () => select(selectBox.value);
    EXT.onSelect.push(seg => { selectBox.value = seg.id; });
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("offline-notes", "Take the strategy with you", "This folder includes its images, fonts, scripts, source metadata and research notes. No server, account, API or network is required to read or explore the saved draft.");
    node.innerHTML += `<button type="button" class="plain" id="print-strategy">Print / save readable PDF</button><p class="status-note">Online URLs are optional verification links. Source titles, status and limitations remain embedded. A printed summary is not a substitute for submitting the actual HTML and required agent package.</p><details><summary>Embedded source register and local research leads</summary>${STRATEGY.sources.map(s => `<article><h3>${esc(s.id)} / ${esc(s.label)}</h3><p>${esc(s.date)} / ${esc(s.type)}<br>${esc(s.verification)}<br>${esc(s.limitation)}<br>${safeURL(s.url) ? `<a href="${esc(safeURL(s.url))}" target="_blank" rel="noopener">${esc(s.label)}</a>` : "Interview source pending"}</p></article>`).join("")}</details>`;
    $("print-strategy").onclick = () => window.print();
    let previouslyOpen = [];
    window.addEventListener("beforeprint", () => { previouslyOpen = [...document.querySelectorAll("details")].map(d => [d, d.open]); previouslyOpen.forEach(([d]) => { d.open = true; }); });
    window.addEventListener("afterprint", () => { previouslyOpen.forEach(([d, open]) => { d.open = open; }); });
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("overview", "The decision in 30 seconds", "ONT reads native molecules. Long reads and modification information matter only when they improve a specific research job enough to justify changing a workflow.", "decision");
    const cards = [
      ["The question", "Which research-use pragmatist segment should ONT win first, with what minimum whole product?"],
      ["Provisional first segment", "Institutional cores with recurring complete-plasmid and selected long-read demand. Not every core or every academic lab."],
      ["Strongest challenger", "Research-stage construct teams: downstream rework may create urgency, but authority, workflow fit and willingness to pay need evidence."],
      ["Largest unknown", "Who can approve a change, and does recurring usable-result volume justify the complete operating workflow?"],
      ["What we do first", "Investigate a recent buying/outsourcing episode. No interview or approved market-entry commitment has happened yet."],
      ["Why not small labs?", "A mail-in annotated result may solve the job without owning prep, analysis, compute and instrument upkeep."]
    ];
    node.innerHTML += `<div class="summary-grid">${cards.map(([title, text]) => `<article class="summary-item"><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("")}</div><p class="status-note">This is the checkpoint hypothesis, not six measured findings. ${refs(["R3", "R2", "R6"])}</p>`;
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("comparison", "Why this segment, not that one?", "Choose any pair, including the small-lab counterexample. Differences below are draft interpretations with research leads, not validated buyer facts.", "decision");
    const options = STRATEGY.segments.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("");
    node.innerHTML += `<div class="toolbar"><label>Candidate A<select id="compare-a">${options}</select></label><label>Candidate B<select id="compare-b">${options}</select></label></div><div id="comparison-body"></div>`;
    $("compare-a").value = STRATEGY.recommendation.segmentId; $("compare-b").value = "biopharma";
    function render() {
      const a = STRATEGY.segments.find(s => s.id === $("compare-a").value);
      const b = STRATEGY.segments.find(s => s.id === $("compare-b").value);
      if (a.id === b.id) { $("comparison-body").innerHTML = '<p class="notice pending">Choose two different segments to see meaningful differences.</p>'; return; }
      const dimensions = [
        ["Job / trigger", s => esc(s.job)],
        ["Buying authority", s => `${esc(s.roles.economic)}<p class="status-note">Proposed role; recent approval episode needed.</p>`],
        ["Alternative today", s => esc(s.alternative)],
        ["Reason to switch", s => esc(s.scores.reason.note)],
        ["Whole-product barriers", s => s.gaps.map(g => `<p>${esc(g.item)} / ${esc(g.status)} hypothesis</p>`).join("")],
        ["Why we might not choose it", s => esc(s.scores.compete.note)],
        ["Workflow economics", s => `${esc(s.scores.price.note)}<p class="status-note">No measured recurring-volume or total-cost comparison yet.</p>`],
        ["Judgment at current weights", s => `${scoreOf(s) === null ? "No score" : scoreOf(s).toFixed(2) + " / 5"} / ${EXT.assess(s).out ? "screened out" : EXT.assess(s).pending ? "not assessed" : "illustrative only"}`],
        ["Research leads and limits", s => refs(s.evidenceRefs)]
      ];
      $("comparison-body").innerHTML = `<div class="table-scroll"><table class="comparison"><thead><tr><th>Decisive dimension</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead><tbody>${dimensions.map(([label, value]) => `<tr><th scope="row">${esc(label)}</th><td>${value(a)}</td><td>${value(b)}</td></tr>`).join("")}</tbody></table></div><p class="notice">A higher illustrative total does not establish demand. Resolve the buying episode, equivalent-output economics and implementation barriers before deciding.</p>`;
    }
    $("compare-a").onchange = render; $("compare-b").onchange = render; EXT.onRank.push(render); render();
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("first-action", "First validate the buying decision", "A specific proposed research action, not an interview result or a decision to buy hardware.", "decision");
    const cards = [
      ["Responsible role", "Alex and Jayson share responsibility. One conducts a jobs-to-be-done conversation; the other checks sources, records assumptions and challenges the interpretation."],
      ["First activity", "Recruit a relevant core decision-maker. Ask about the most recent retained, changed or outsourced sequencing workflow, not general enthusiasm for ONT."],
      ["Evidence to collect", "Trigger, economic approver, recurring usable-result demand, labor/compute/reporting costs, rejected alternatives, integration problems and trusted peer references."],
      ["Proposed proceed condition", "A concrete recurring job plus a reachable approver and an integration path worth testing. This is a decision rule proposed by the team, not a validated numerical cutoff."],
      ["Proposed stop / redirect", "Outsourcing already solves the job economically, approval is unreachable, volume is sporadic, or implementing the workflow defeats the value. Compare research-stage biopharma instead of defending cores."],
      ["After the conversation", "With permission, record/transcribe, anonymize and supply the transcript to the real agent. Rerun the same prompt, review instruction changes and preserve the before/after."]
    ];
    node.innerHTML += `<div class="summary-grid">${cards.map(([title, text]) => `<article class="summary-item"><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("")}</div><p class="notice pending">Assignment minimum: one real conversation. Three to five is an optional strategy proposal, not a completed sample. Interview status: pending.</p>`;
    $("firstMove").textContent = STRATEGY.firstMove;
  });
})();


(() => {
  const openBySegment = new Map();
  EXT.onSelect.push(seg => {
    const detail = $("detail");
    const headings = [...detail.querySelectorAll(":scope > h3")];
    headings.forEach(heading => {
      const group = document.createElement("details");
      group.className = "detail-group"; group.dataset.section = heading.textContent;
      const summary = document.createElement("summary"); summary.textContent = heading.textContent;
      group.append(summary); heading.before(group);
      let next = heading.nextSibling;
      while (next && !(next.nodeType === 1 && next.tagName === "H3")) {
        const following = next.nextSibling; group.append(next); next = following;
      }
      heading.remove();
      group.open = openBySegment.get(seg.id)?.has(summary.textContent) || false;
      group.addEventListener("toggle", () => {
        const current = openBySegment.get(seg.id) || new Set();
        if (group.open) current.add(summary.textContent); else current.delete(summary.textContent);
        openBySegment.set(seg.id, current);
      });
    });
    const roles = detail.querySelector(":scope > .roles");
    if (roles) {
      const details = document.createElement("details"); details.className = "detail-group";
      details.innerHTML = "<summary>Buyer roles and current alternative</summary>";
      roles.before(details); details.append(roles);
    }
  });
  EXT.finalize = () => {
    for (const node of document.querySelectorAll(".feature-panel")) {
      if (node.id === "overview") continue;
      const details = document.createElement("details"); details.className = "workbench-group";
      details.innerHTML = `<summary>Explore ${esc(node.querySelector("h2").textContent.toLowerCase())}</summary>`;
      const children = [...node.children].slice(3); children.forEach(child => details.append(child)); node.append(details);
    }
  };
})();


(() => {
  EXT.init.push(() => {
    const nav = document.createElement("nav"); nav.className = "section-nav"; nav.setAttribute("aria-label", "Open-house strategy questions");
    nav.innerHTML = '<a href="#comparison">Why this recommendation?</a><a href="#sources">What evidence and exclusions?</a><a href="#first-action">What would you do first?</a><a href="#decision">Inspect the saved hypothesis</a>';
    $("main").insertBefore(nav, $("main").firstChild);
    $("sources").closest("section").id = "evidence-ledger";
    $("ignored").closest("section").id = "ignored-material";
    $("sources").tabIndex = -1;
    function reveal(target) {
      if (target.classList.contains("feature-panel")) target.querySelector(":scope > .workbench-group")?.setAttribute("open", "");
      let ancestor = target.parentElement;
      while (ancestor) { if (ancestor.tagName === "DETAILS") ancestor.open = true; ancestor = ancestor.parentElement; }
      target.tabIndex = -1; target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start", behavior: "auto" });
    }
    document.addEventListener("click", event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute("href").slice(1));
      if (!target) return;
      reveal(target);
    });
    EXT.reveal = reveal;
  });
})();


(() => {
  const oldSourceLink = sourceLink;
  sourceLink = id => `<button type="button" class="source-button" data-source="${esc(id)}" aria-haspopup="dialog">[${esc(id)}] ${esc(STRATEGY.sources.find(s => s.id === id)?.label || "Unresolved source")}</button>`;
  EXT.init.push(() => {
    const node = panel("evidence-explorer", "Show the evidence, including its limits", "Search source titles, supported context and caveats. A source's existence does not independently verify the claim or the score.");
    const types = [...new Set(STRATEGY.sources.map(s => s.type))];
    node.innerHTML += `<div class="toolbar"><label>Search<input type="search" id="evidence-search" placeholder="e.g. buyer, plasmid, compute"></label><label>Source type<select id="evidence-type"><option value="">All types</option>${types.map(t => `<option>${esc(t)}</option>`).join("")}</select></label><label>Segment<select id="evidence-segment"><option value="">All candidates</option>${STRATEGY.segments.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}</select></label></div><p id="evidence-count" class="status-note" role="status"></p><div class="evidence-list" id="evidence-results"></div>`;
    const dialog = document.createElement("dialog"); dialog.id = "source-dialog"; dialog.setAttribute("aria-labelledby", "source-dialog-title");
    dialog.innerHTML = '<button class="plain secondary" id="close-source" type="button">Close source</button><div id="source-dialog-body"></div>'; document.body.append(dialog);
    $("close-source").onclick = () => dialog.close();
    let opener = null;
    dialog.addEventListener("close", () => { if (opener?.isConnected) opener.focus({ preventScroll: true }); });
    function render() {
      const query = $("evidence-search").value.trim().toLowerCase();
      const type = $("evidence-type").value, segment = $("evidence-segment").value;
      const sources = STRATEGY.sources.filter(s => (!query || [s.id, s.label, s.supports, s.limitation, s.verification].join(" ").toLowerCase().includes(query)) && (!type || s.type === type) && (!segment || s.segments.includes(segment)));
      $("evidence-count").textContent = `${sources.length} source records. Research bundles may repeat the same underlying source; not independent votes.`;
      $("evidence-results").innerHTML = sources.length ? sources.map(s => `<article class="evidence-card"><h3>${sourceLink(s.id)}</h3><span class="chip">${esc(s.type)}</span><p>${esc(s.verification)}</p><p><strong>Limit:</strong> ${esc(s.limitation)}</p></article>`).join("") : '<p class="notice">No matching sources. Clear a filter to see the register.</p>';
    }
    for (const id of ["evidence-search", "evidence-type", "evidence-segment"]) $(id).addEventListener(id === "evidence-search" ? "input" : "change", render);
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-source]");
      if (!button) return;
      const source = STRATEGY.sources.find(s => s.id === button.dataset.source);
      if (!source) return;
      opener = button;
      $("source-dialog-body").innerHTML = `<h2 id="source-dialog-title">${esc(source.id)} / ${esc(source.label)}</h2><p><span class="chip">${esc(source.type)}</span></p><p><strong>Date:</strong> ${esc(source.date)}</p><p><strong>Verification:</strong> ${esc(source.verification)}</p><p><strong>Supports:</strong> ${esc(source.supports)}</p><p><strong>Limitation / counterargument:</strong> ${esc(source.limitation)}</p><p>${oldSourceLink(source.id)}</p><p class="status-note">Reading a local note is not verification of a linked external claim. No exact numerical judgment or purchase approval has been established by this register.</p>`;
      dialog.showModal();
    });
    render(); drawStatic(); select(selectedId);
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("whole-product", "Who supplies the complete outcome?", "Inspect a minimum research workflow. These ownership hypotheses need verification; no named integration partner is fabricated.");
    node.innerHTML += `<div class="toolbar"><label>Research job<select id="workflow-segment">${STRATEGY.segments.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}</select></label></div><div id="workflow-body"></div>`;
    $("workflow-segment").value = selectedId;
    function render() {
      const seg = STRATEGY.segments.find(s => s.id === $("workflow-segment").value);
      const steps = [
        ["Sample intake and preparation", "Customer / service operator", "Confirm input requirements, labor, repeat work and safe sample handling."],
        ["Sequencing hardware and consumables", "ONT offering; fit to verify", "Match volume, batch utilization and required output, not the largest device."],
        ["Compute and basecalling", "ONT software + customer compute", "Check hardware, configuration, operation and model/chemistry version."],
        ["Application analysis", "ONT / customer / unresolved provider", seg.scores.whole.note],
        ["Interpretable report and integration", "Customer or unresolved partner", "No named LIMS/reporting partner has been established for this buyer."],
        ["Training, support and acceptance", "ONT + customer; availability to verify", "Test who owns failures, turnaround and acceptance with comparable users."]
      ];
      $("workflow-body").innerHTML = `<div class="steps">${steps.map(([name, owner, caveat]) => `<details><summary>${esc(name)}</summary><p><strong>Proposed owner:</strong> ${esc(owner)}</p><p>${esc(caveat)}</p><p class="status-note">Not independently verified for ${esc(seg.name)}.</p></details>`).join("")}</div><details><summary>Levitt: what is core, expected, augmented and potential?</summary><div class="feature-grid"><p><strong>Generic:</strong> sequence data from native molecules.</p><p><strong>Expected:</strong> the buyer's usable result, reliable intake, reporting, turnaround and support. Not automatically turnkey.</p><p><strong>Augmented:</strong> additional native/long-range information only when it exceeds this buyer's expectations and serves the job.</p><p><strong>Potential:</strong> a packaged core-service workflow with integrated billing, training and operating references. A proposal, not an existing product claim.</p></div></details><p class="status-note">${refs(seg.evidenceRefs)}</p>`;
    }
    $("workflow-segment").onchange = render; render();
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("buyer-journey", "From a research problem to routine use", "Inspect who might participate at each step and what evidence is missing. This is a proposed journey, not a documented ONT sales funnel.");
    node.innerHTML += `<div class="toolbar"><label>Candidate<select id="journey-segment">${STRATEGY.segments.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}</select></label></div><div class="steps" id="journey-steps"></div>`;
    $("journey-segment").value = selectedId;
    function render() {
      const seg = STRATEGY.segments.find(s => s.id === $("journey-segment").value);
      const stages = [
        ["1 / Trigger", seg.roles.user, "What recent research failure, waiting time or incomplete answer actually caused a search?"],
        ["2 / Current workaround", seg.roles.user, `Which alternative was used and why? ${seg.alternative}`],
        ["3 / Evaluate", seg.roles.technical, "Which acceptance criteria, workflow trials, versions and independent comparisons mattered?"],
        ["4 / Technical approval", seg.roles.technical, "Who could veto the setup, compute, integration, support or reporting?"],
        ["5 / Budget approval", seg.roles.economic, "Who owned the funds, what else competed for them, and who signed? Role unverified."],
        ["6 / Routine use", "Actual workflow owner: unresolved", "Who handles repeat work, maintains quality and can recommend the service to a peer?"]
      ];
      $("journey-steps").innerHTML = stages.map(([stage, role, question]) => `<details><summary>${esc(stage)}</summary><p><strong>Proposed participant:</strong> ${esc(role)}</p><p>${esc(question)}</p><p class="status-note">Evidence needed: a specific recent episode, permitted anonymized interview, and relevant operating documents. Not yet supplied.</p></details>`).join("");
    }
    $("journey-segment").onchange = render; render();
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("weight-scenarios", "What would have to matter more?", "Change preferences, not research facts. Presets are team-proposed examples; the saved call and validation action never become newly researched recommendations.");
    const presets = {
      baseline: STRATEGY.criteria.map(c => c.weight),
      authority: [5, 4, 3, 2, 2, 4, 3, 1],
      readiness: [3, 4, 5, 3, 5, 3, 3, 1],
      adjacency: [3, 4, 3, 3, 4, 4, 2, 5]
    };
    node.innerHTML += `<div class="toolbar"><button class="plain" data-preset="baseline" type="button">Baseline weights</button><button class="plain secondary" data-preset="authority" type="button">Buying authority first</button><button class="plain secondary" data-preset="readiness" type="button">Implementation readiness first</button><button class="plain secondary" data-preset="adjacency" type="button">Adjacent-market leverage first</button></div><div id="scenario-explanation"></div>`;
    node.querySelectorAll("[data-preset]").forEach(button => {
      button.onclick = () => {
        presets[button.dataset.preset].forEach((value, i) => { weights[STRATEGY.criteria[i].id] = value; });
        drawSliders(); redraw();
      };
    });
    function render() {
      const changes = STRATEGY.criteria.filter(c => weights[c.id] !== c.weight);
      const usable = ranked().filter(r => !r.out && !r.pending && r.score !== null);
      const baseline = STRATEGY.segments.find(s => s.id === STRATEGY.recommendation.segmentId);
      const lead = usable[0]?.seg;
      const contributions = lead && baseline && lead.id !== baseline.id ? STRATEGY.criteria.map(c => ({
        label: c.label, difference: (lead.scores[c.id].s - baseline.scores[c.id].s) * weights[c.id]
      })).sort((a, b) => Math.abs(b.difference) - Math.abs(a.difference)) : [];
      $("scenario-explanation").innerHTML = `<p class="notice">${esc($("holds").textContent)}</p><p><strong>Changed preferences:</strong> ${changes.length ? changes.map(c => `${esc(c.label)} ${c.weight} -> ${weights[c.id]}`).join("; ") : "None; baseline weights."}</p>${contributions.length ? `<p><strong>Largest arithmetic drivers against the saved hypothesis:</strong> ${contributions.slice(0, 3).map(c => `${esc(c.label)} (${c.difference >= 0 ? "+" : ""}${c.difference} unnormalized judgment points)`).join("; ")}.</p>` : ""}<p class="status-note">These contributions explain the weighted arithmetic, not causal market effects or probabilities. Score uncertainty is separate from preference sensitivity.</p>`;
    }
    EXT.onRank.push(render); render();
  });
})();


(() => {
  const proposedDefaults = [
    { from: "core", to: "methyl", label: "Core service -> a native/phased epigenetics job", leverage: "Same institutional buyer, new application / whole-product reuse", extra: "Modification calling, independent concordance, reporting and an actual recurring user job.", basis: ["R3", "R5", "R7"] },
    { from: "core", to: "biopharma", label: "Core research service -> research construct team", leverage: "Channel/reference hypothesis, not automatic whole-product transfer", extra: "Demonstrate research-team demand and purchasing autonomy; an external core service competes with their in-house ownership.", basis: ["R2", "R6"] }
  ];
  STRATEGY.adjacencies ||= STRATEGY.meta.status === "illustrative" ? proposedDefaults : [];
  const edges = STRATEGY.adjacencies;
  EXT.init.push(() => {
    const node = panel("adjacency", "Rank is not a market-entry sequence", "Only explicitly proposed relationships appear here. Changing weights cannot invent a new expansion path; edges stay attached to stable segment IDs.");
    node.innerHTML += '<svg id="adjacency-graph" viewBox="0 0 760 230" role="group" aria-label="Proposed expansion relationships from institutional cores"></svg><div class="edge-list" id="adjacency-edges"></div><div class="notice" id="edge-detail">Choose a proposed relationship to see what can be reused and what is still missing.</div>';
    const valid = edges.every(edge => STRATEGY.segments.some(s => s.id === edge.from) && STRATEGY.segments.some(s => s.id === edge.to));
    if (!valid) {
      $("edge-detail").textContent = "Expansion graph unavailable: an edge references a segment not in this strategy.";
      $("edge-detail").classList.add("error"); return;
    }
    const fromIds = [...new Set(edges.map(edge => edge.from))], toIds = [...new Set(edges.map(edge => edge.to))];
    const graphHeight = Math.max(230, Math.max(fromIds.length, toIds.length) * 110);
    $("adjacency-graph").setAttribute("viewBox", `0 0 760 ${graphHeight}`);
    const position = (ids, id) => (ids.indexOf(id) + .5) * graphHeight / ids.length;
    let graph = '<defs><marker id="adj-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#007fa8"/></marker></defs>';
    edges.forEach(edge => { graph += `<path d="M260 ${position(fromIds, edge.from)} L495 ${position(toIds, edge.to)}" stroke="#007fa8" stroke-width="2" fill="none" stroke-dasharray="6 4" marker-end="url(#adj-arrow)"/>`; });
    for (const [ids, x, fill, text] of [[fromIds, 12, "#014366", "#fff"], [toIds, 505, "#e2f9ff", "#162c36"]]) {
      ids.forEach(id => {
        const y = position(ids, id);
        graph += `<rect x="${x}" y="${y - 40}" width="245" height="80" fill="${fill}" rx="3"/>`;
        wrapText(STRATEGY.segments.find(s => s.id === id).name, 27).forEach((line, i) => { graph += `<text x="${x + 122}" y="${y - 5 + i * 20}" text-anchor="middle" font-size="14" fill="${text}">${esc(line)}</text>`; });
      });
    }
    if (!edges.length) graph += '<text x="380" y="100" text-anchor="middle" fill="#52636b" font-size="15">No justified adjacency has been supplied.</text>';
    $("adjacency-graph").innerHTML = graph;
    $("adjacency-edges").innerHTML = edges.map((edge, i) => `<button type="button" class="plain secondary" data-edge="${i}">${esc(edge.label)} / proposed</button>`).join("");
    node.querySelectorAll("[data-edge]").forEach(button => {
      button.onclick = () => {
        const edge = edges[Number(button.dataset.edge)];
        $("edge-detail").innerHTML = `<strong>${esc(edge.leverage)}</strong><p><strong>Additional work:</strong> ${esc(edge.extra)}</p><p>${refs(edge.basis)}</p><p class="status-note">No actual transfer, demand prevalence or regulated release opportunity has been established.</p>`;
      };
    });
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("frameworks", "Course ideas that change the decision", "Five lenses should challenge the strategy rather than decorate it. These applications are grounded in the checkpoint, not claims that the full course reader was available here.");
    const lenses = [
      ["Drucker / opportunity and process need", "The opportunity is a recurring incomplete research answer or operational burden, not every capability of nanopore sensing. Ask which recent costly process actually motivates change."],
      ["Levitt / whole product", "A usable service includes prep, compute, reports, support and predictable operation. Check what the buyer expects before calling an extra feature augmented value."],
      ["Moore / application-specific adoption", "Choose a narrow recurring job, real economic buyer and relevant operating references. One core service does not prove a universal chasm crossing. Numeric gates here are project conventions."],
      ["Christensen / novelty is not disruption", "A radical mechanism can sustain an incumbent customer's research. Disruption requires a customer/market trajectory; portability alone is not proof."],
      ["Ries and Trout / credible opening", "Compare local service fit with outsourcing and PacBio/Illumina propositions. Native methylation is not blanket uniqueness; require an application-specific difference with reasons to believe."]
    ];
    node.innerHTML += lenses.map(([name, text]) => `<details><summary>${esc(name)}</summary><p>${esc(text)}</p></details>`).join("");
    const terms = [
      ["Beachhead", "One narrow first segment and recurring job that can be won credibly before expanding."],
      ["Whole product", "All components and support needed for the customer's usable outcome, not just the device."],
      ["Pragmatist", "A buyer seeking dependable outcomes and comparable references rather than novelty."],
      ["Core facility", "An institutional shared service that processes research work for multiple users."],
      ["Plasmid", "A DNA construct; a complete, interpretable sequence may be the job rather than isolated reads."],
      ["Native / phased methylation", "Modification information on original molecules, with long-range context where the research question needs it."],
      ["Economic buyer", "The person or group that can approve spending; not automatically the scientist operating the device."]
    ];
    node.innerHTML += `<details><summary>Plain-English glossary</summary><dl class="roles">${terms.map(([term, meaning]) => `<dt>${esc(term)}</dt><dd>${esc(meaning)}</dd>`).join("")}</dl></details>`;
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("interview-change", "What changed after the conversation?", "Awaiting actual comparable agent runs and an anonymized, permission-based interview. No quotes, score changes or recommendation reversals are invented.");
    node.innerHTML += `<p class="notice pending" id="interview-status">Interview and actual before/after runs not supplied. Import remains local to this browser tab; nothing is uploaded or automatically persisted.</p><div class="toolbar"><label>Actual comparison JSON<input type="file" id="interview-import" accept=".json,application/json"></label><button type="button" class="plain secondary" id="interview-format">Download empty input structure</button></div><details><summary>Required evidence and comparability</summary><p>Supply before/after wrappers with runId, timestamp, model, instructionsId, prompt and a complete schema-v2 strategy. The same decision prompt and criterion definitions are required. Supply interview.sourceId, permissionRecorded:true, anonymized:true and a permitted anonymized excerpt. Different model or instruction versions are flagged as confounds, not attributed to the interview alone.</p><p>The page checks structure and your attestations, not whether a real conversation occurred. An unchanged recommendation can be a genuine result. Preserve originals and the full evidence note in the assignment package.</p></details><div id="interview-result"></div>`;
    $("interview-format").onclick = () => downloadJSON("interview-comparison-empty.json", {
      before: { runId: "", timestamp: "", model: "", instructionsId: "", prompt: "", strategy: null },
      after: { runId: "", timestamp: "", model: "", instructionsId: "", prompt: "", strategy: null },
      interview: { sourceId: "", permissionRecorded: false, anonymized: false, excerpt: "" }
    });
    readJSONFile($("interview-import"), $("interview-status"), data => {
      const errors = [];
      if (!data || typeof data !== "object" || Array.isArray(data)) { notice($("interview-status"), "Comparison must be a JSON object.", "error"); return; }
      for (const side of ["before", "after"]) {
        const run = data[side];
        if (!run || typeof run !== "object") { errors.push(`${side}: actual run wrapper required`); continue; }
        for (const key of ["runId", "timestamp", "model", "instructionsId", "prompt"])
          if (typeof run[key] !== "string" || !run[key].trim()) errors.push(`${side}.${key}: required`);
        errors.push(...EXT.validate(run.strategy).map(error => `${side}: ${error}`));
      }
      if (!data.interview || data.interview.permissionRecorded !== true || data.interview.anonymized !== true ||
          typeof data.interview.sourceId !== "string" || !data.interview.sourceId.trim() ||
          typeof data.interview.excerpt !== "string" || !data.interview.excerpt.trim()) errors.push("A source ID, permitted anonymized excerpt and both interview attestations are required.");
      if (!errors.length) {
        if (data.before.runId === data.after.runId) errors.push("Before and after must be distinct actual runs.");
        if (!Number.isFinite(Date.parse(data.before.timestamp)) || !Number.isFinite(Date.parse(data.after.timestamp)) || Date.parse(data.after.timestamp) < Date.parse(data.before.timestamp)) errors.push("Provide valid before/after timestamps in chronological order.");
        if (data.before.prompt !== data.after.prompt) errors.push("Decision prompts differ; rerun the same prompt before attributing a change.");
        if (JSON.stringify(data.before.strategy.criteria) !== JSON.stringify(data.after.strategy.criteria)) errors.push("Criterion definitions/default weights differ; the runs are not directly comparable.");
        if (data.before.strategy.meta.datasetId !== data.after.strategy.meta.datasetId) errors.push("Runs must use the same study dataset ID.");
      }
      if (errors.length) { notice($("interview-status"), errors.join("; "), "error"); return; }
      const before = data.before.strategy, after = data.after.strategy;
      const confounds = ["model", "instructionsId"].filter(key => data.before[key] !== data.after[key]);
      const fields = [
        ["Recommendation", before.recommendation, after.recommendation],
        ["First action", before.firstMove, after.firstMove],
        ["Reversal conditions", before.killCriteria, after.killCriteria]
      ];
      const ids = [...new Set([...before.segments, ...after.segments].map(s => s.id))];
      ids.forEach(id => {
        const a = before.segments.find(s => s.id === id), b = after.segments.find(s => s.id === id);
        for (const key of ["roles", "scores", "gaps", "position", "unlocks"])
          fields.push([`${a?.name || b?.name} / ${key}`, a?.[key] ?? "Not in this run", b?.[key] ?? "Not in this run"]);
      });
      const changed = fields.filter(([, a, b]) => JSON.stringify(a) !== JSON.stringify(b));
      $("interview-result").innerHTML = `<p><strong>User-supplied runs:</strong> ${esc(data.before.runId)} -> ${esc(data.after.runId)}</p><p><strong>Source:</strong> ${esc(data.interview.sourceId)}</p><blockquote>${esc(data.interview.excerpt)}</blockquote>${confounds.length ? `<p class="notice pending">Changed ${esc(confounds.join(" and "))}: do not attribute differences to the interview alone.</p>` : ""}<p>${changed.length} compared fields changed. ${changed.length ? "Changes are displayed, not automatically treated as correct." : "No compared field changed; unchanged can be a valid result. Document how the evidence changed confidence or exposed a remaining gap."}</p><div class="table-scroll"><table class="comparison"><thead><tr><th>Changed field</th><th>Before</th><th>After</th></tr></thead><tbody>${changed.map(([label, a, b]) => `<tr><th scope="row">${esc(label)}</th><td><pre>${esc(typeof a === "string" ? a : JSON.stringify(a, null, 2))}</pre></td><td><pre>${esc(typeof b === "string" ? b : JSON.stringify(b, null, 2))}</pre></td></tr>`).join("")}</tbody></table></div><label class="review-note-label">Your interpretation of these changes<textarea id="interview-interpretation" placeholder="What surprised you, what did you change, and what should not be attributed to the interview?"></textarea></label><button type="button" class="plain secondary" id="save-interview-review">Save supplied comparison and interpretation</button>`;
      $("save-interview-review").onclick = () => downloadJSON("interview-comparison-reviewed.json", { ...data, teamInterpretation: $("interview-interpretation").value });
      notice($("interview-status"), "User-supplied comparison loaded locally. The baseline strategy has not been overwritten.");
    });
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("learning-trail", "Five exchanges, with human judgment", "Awaiting your actual saved process trail. Use five selected exchanges, including an interview before/after pair, not a fabricated demonstration chat.");
    node.innerHTML += `<p class="notice pending" id="trail-status">No actual exchanges supplied. Import a local JSON record; this page does not call a model or upload conversations.</p><div class="toolbar"><label>Saved exchanges JSON<input type="file" id="trail-import" accept=".json,application/json"></label><button class="plain secondary" type="button" id="trail-format">Download empty trail structure</button></div><div id="trail-results"></div>`;
    $("trail-format").onclick = () => downloadJSON("five-exchanges-empty.json", {
      anonymized: false,
      exchanges: Array.from({ length: 5 }, () => ({ id: "", stage: "", prompt: "", answer: "", critique: "", change: "", evidenceRefs: [] })),
      interviewSourceId: ""
    });
    readJSONFile($("trail-import"), $("trail-status"), data => {
      const errors = [];
      if (!data || data.anonymized !== true || !Array.isArray(data.exchanges) || data.exchanges.length !== 5)
        errors.push("Exactly five user-supplied exchanges and anonymized:true are required.");
      else {
        const ids = new Set();
        data.exchanges.forEach((item, index) => {
          for (const key of ["id", "stage", "prompt", "answer", "critique", "change"])
            if (typeof item?.[key] !== "string" || !item[key].trim()) errors.push(`Exchange ${index + 1}: ${key} required`);
          if (ids.has(item?.id)) errors.push("Exchange IDs must be unique."); ids.add(item?.id);
          if (!Array.isArray(item?.evidenceRefs) || item.evidenceRefs.some(ref => typeof ref !== "string")) errors.push(`Exchange ${index + 1}: evidenceRefs must be text IDs`);
        });
        if (!data.exchanges.some(e => e.stage === "pre-interview") || !data.exchanges.some(e => e.stage === "post-interview"))
          errors.push("Include stages pre-interview and post-interview.");
        if (typeof data.interviewSourceId !== "string" || !data.interviewSourceId.trim()) errors.push("interviewSourceId is required.");
      }
      if (errors.length) { notice($("trail-status"), errors.join("; "), "error"); return; }
      $("trail-results").innerHTML = data.exchanges.map((item, i) => `<details><summary>${i + 1} / ${esc(item.stage)} / ${esc(item.id)}</summary><p class="mini-label">Actual prompt</p><p>${esc(item.prompt)}</p><p class="mini-label">Relevant answer</p><p>${esc(item.answer)}</p><p class="mini-label">Team critique</p><p>${esc(item.critique)}</p><p class="mini-label">Change / reason</p><p>${esc(item.change)}</p><p class="status-note">User-supplied evidence IDs: ${esc(item.evidenceRefs.join(", ") || "None provided")} / interview source ${esc(data.interviewSourceId)}</p></details>`).join("");
      notice($("trail-status"), "Five user-supplied exchanges loaded. Their authenticity is not automatically verified; preserve original runs in the final package.");
    });
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("agent-handoff", "Ask the real strategy agent", "The HTML is a saved research strategy, not a chatbot. No shared-agent URL was supplied in the project, so visitor access is not claimed.");
    const questions = [
      "Why this recommendation and not the obvious alternative?",
      "What evidence is this based on, and what did your builders tell you to ignore?",
      "What would you do first, and why that?"
    ];
    node.innerHTML += `<p class="notice pending" id="agent-status">Actual agent link and visitor access: not supplied / not verified.</p>${questions.map((q, i) => `<div class="copy-question"><p>${esc(q)}</p><button class="plain secondary" type="button" data-question="${i}">Select question for copying</button></div>`).join("")}<textarea id="question-copy" readonly aria-label="Selected visitor question"></textarea><details><summary>Add a link after checking real visitor access</summary><label class="review-note-label">Actual HTTPS shared-agent URL<input type="text" id="agent-url" placeholder="Paste the actual shared-agent link"></label><label class="toggle"><input type="checkbox" id="agent-access"><span>I checked this specific link in a visitor account or signed-out browser and confirmed appropriate access.</span></label><button type="button" class="plain" id="set-agent">Show user-confirmed link</button><p class="status-note">This is your access attestation, not an automated authentication check. The link remains local to this tab and is not bundled into the saved draft.</p></details><div id="agent-link"></div>`;
    node.querySelectorAll("[data-question]").forEach(button => {
      button.onclick = () => { $("question-copy").value = questions[Number(button.dataset.question)]; $("question-copy").focus(); $("question-copy").select(); };
    });
    $("set-agent").onclick = () => {
      const url = safeURL($("agent-url").value.trim());
      if (!url.startsWith("https://") || !$("agent-access").checked) { notice($("agent-status"), "Supply an actual HTTPS URL and confirm you tested visitor access. No link is shown yet.", "error"); return; }
      $("agent-link").innerHTML = `<p><a class="button" href="${esc(url)}" target="_blank" rel="noopener">Open the user-confirmed real agent</a></p>`;
      notice($("agent-status"), "User-confirmed link added to this tab. The page does not independently verify authentication, permissions or model behavior.");
    };
  });
})();


(() => {
  EXT.init.push(() => {
    const node = panel("economics", "When could ownership beat outsourcing?", "An input-driven cost scenario, not researched prices or ROI. Compare equivalent accepted usable outputs over one common period. Every numeric field is blank until you supply it.");
    const inputs = [
      ["months", "Period (months)", 1, 1],
      ["volume", "Accepted usable results per month", 1, 1],
      ["capital", "Instrument capital charged to this period", 0, "any"],
      ["setup", "One-time setup, integration and training cost", 0, "any"],
      ["fixed", "Fixed monthly support / compute / upkeep", 0, "any"],
      ["consumables", "Consumables per nominal attempt at full batch utilization", 0, "any"],
      ["labor", "Labor cost per in-house attempt", 0, "any"],
      ["compute", "Variable compute / reporting per attempt", 0, "any"],
      ["failure", "Fraction of attempts needing repeat (%)", 0, "any"],
      ["utilization", "Actual consumable batch utilization (%)", 0.01, "any"],
      ["service", "Outsourced price per accepted usable result", 0, "any"],
      ["shipping", "Shipping / logistics per outsourced result", 0, "any"],
      ["handling", "Internal labor / handling per outsourced result", 0, "any"]
    ];
    node.innerHTML += `<form id="cost-form"><div class="toolbar"><label>Currency<select id="cost-currency"><option>USD</option><option>GBP</option><option>EUR</option></select></label><label>Quote / scenario date<input type="date" id="cost-date" required></label></div><div class="feature-grid">${inputs.map(([id, label, min, step]) => `<label class="review-note-label">${esc(label)}<input type="number" id="cost-${id}" min="${min}" step="${step}" ${id === "failure" ? 'max="99.99"' : id === "utilization" ? 'max="100"' : ""} required></label>`).join("")}</div><label class="review-note-label">Source, assumptions and excluded costs<textarea id="cost-basis" required placeholder="Quote IDs, chemistry/workflow version, labor basis, accepted-result definition, overhead and costs not included"></textarea></label><button class="plain" type="submit">Compare supplied costs</button><button class="plain secondary" type="reset">Clear cost scenario</button></form><p class="notice pending" id="cost-status">Awaiting complete comparable input data. Zero is an explicit input, not a default for an unknown cost.</p><div id="cost-results"></div><details><summary>How this scenario is calculated</summary><p>The selected capital and setup are fully charged to this period, without automatic resale, depreciation, financing or residual value. Required attempts account for the supplied repeat fraction. Consumables are adjusted by actual batch utilization; labor and compute are supplied per attempt. Outsourced costs include result price, logistics and internal handling.</p><p>The same accepted usable output is assumed on both sides. Differences in quality, annotation, turnaround or acceptance require a different comparison. Results exclude unentered opportunity costs, taxes and risks; document them above. Cost preference is not evidence of buying authority or market demand.</p></details>`;
    $("cost-form").addEventListener("submit", event => {
      event.preventDefault();
      const values = {};
      for (const [id] of inputs) {
        const raw = $("cost-" + id).value.trim();
        if (!raw || !Number.isFinite(Number(raw))) { notice($("cost-status"), `Unknown or invalid input: ${id}. No result calculated.`, "error"); $("cost-results").replaceChildren(); return; }
        values[id] = Number(raw);
      }
      const invalid = inputs.some(([id, , min]) => values[id] < min) || values.failure >= 100 || values.utilization > 100 ||
        !Number.isInteger(values.months) || !Number.isInteger(values.volume) || !$("cost-date").value || !$("cost-basis").value.trim();
      if (invalid) { notice($("cost-status"), "Check period/volume integers, nonnegative costs, repeat below 100%, utilization 0-100%, date and source assumptions.", "error"); $("cost-results").replaceChildren(); return; }
      const count = values.months * values.volume;
      const attemptCost = values.consumables / (values.utilization / 100) + values.labor + values.compute;
      const variable = attemptCost / (1 - values.failure / 100);
      const fixed = values.capital + values.setup + values.fixed * values.months;
      const service = values.service + values.shipping + values.handling;
      const houseTotal = fixed + count * variable, serviceTotal = count * service;
      if (![count, variable, fixed, service, houseTotal, serviceTotal].every(Number.isFinite)) { notice($("cost-status"), "Inputs produce an unrepresentable result; reduce the magnitudes. No comparison returned.", "error"); $("cost-results").replaceChildren(); return; }
      const money = n => new Intl.NumberFormat("en", { style: "currency", currency: $("cost-currency").value }).format(n);
      const breakEven = service > variable ? Math.ceil(fixed / (service - variable)) : null;
      $("cost-results").innerHTML = `<div class="summary-grid"><article class="summary-item"><h3>In-house / selected period</h3><p>${money(houseTotal)}</p><p class="status-note">${money(houseTotal / count)} per accepted result</p></article><article class="summary-item"><h3>Outsourced / same output</h3><p>${money(serviceTotal)}</p><p class="status-note">${money(service)} per accepted result</p></article><article class="summary-item"><h3>At these supplied assumptions</h3><p>${houseTotal < serviceTotal ? "In-house costs less" : houseTotal > serviceTotal ? "Outsourcing costs less" : "Costs tie"}</p><p class="status-note">${count.toLocaleString()} accepted results in ${values.months} months</p></article></div><p>${breakEven === null ? "No positive per-result cost advantage for in-house work at these inputs; a cost break-even is not established." : `Fixed-period cost crossover: approximately ${breakEven.toLocaleString()} accepted results over this same period. This is not a payback time or measured ROI.`}</p><p class="status-note"><strong>Scenario date:</strong> ${esc($("cost-date").value)}<br><strong>User-supplied basis / exclusions:</strong> ${esc($("cost-basis").value)}</p>`;
      notice($("cost-status"), "Calculated from your inputs only. No price, volume, buying decision or ROI has been independently established.");
    });
    $("cost-form").addEventListener("reset", () => {
      $("cost-results").replaceChildren(); notice($("cost-status"), "Awaiting complete comparable input data.", "pending");
    });
  });
})();


(() => {
  const dataset = JSON.stringify(STRATEGY);
  async function fingerprint() {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(dataset));
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  }
  EXT.init.push(() => {
    const node = panel("portable-scenario", "Save a preference scenario without changing the strategy", "Export/import weights, gate state, selected candidate and comparison choices. A SHA-256 strategy fingerprint prevents a scenario from silently applying to different underlying evidence.");
    node.innerHTML += `<div class="toolbar"><button class="plain" type="button" id="export-scenario">Download this scenario</button><label>Scenario JSON<input type="file" id="import-scenario" accept=".json,application/json"></label></div><p class="notice" id="portable-status">Local files only. Interview content, cost inputs and agent links are not included; no browser storage or uploads.</p>`;
    $("export-scenario").onclick = async () => {
      let hash;
      try { hash = await fingerprint(); }
      catch (error) { notice($("portable-status"), `Cannot fingerprint this strategy in this browser: ${error.message}`, "error"); return; }
      downloadJSON("ont-preference-scenario.json", {
        scenarioVersion: 1, schemaVersion: 2, datasetId: STRATEGY.meta.datasetId, strategySha256: hash,
        weights: { ...weights }, showstoppers: ssOn, selectedId,
        comparison: { a: $("compare-a").value, b: $("compare-b").value }
      });
      notice($("portable-status"), "Scenario downloaded. The saved working hypothesis and first validation action are unchanged.");
    };
    readJSONFile($("import-scenario"), $("portable-status"), async data => {
      let hash;
      try { hash = await fingerprint(); }
      catch (error) { notice($("portable-status"), `Cannot verify this strategy fingerprint: ${error.message}`, "error"); return; }
      const ids = STRATEGY.criteria.map(c => c.id);
      const segmentIds = STRATEGY.segments.map(s => s.id);
      const object = data?.weights && typeof data.weights === "object" && !Array.isArray(data.weights);
      if (!data || data.scenarioVersion !== 1 || data.schemaVersion !== 2 || data.datasetId !== STRATEGY.meta.datasetId ||
          data.strategySha256 !== hash || !object || Object.keys(data.weights).length !== ids.length ||
          ids.some(id => !Object.hasOwn(data.weights, id) || !Number.isInteger(data.weights[id]) || data.weights[id] < 0 || data.weights[id] > 5) ||
          typeof data.showstoppers !== "boolean" || !segmentIds.includes(data.selectedId) ||
          !segmentIds.includes(data.comparison?.a) || !segmentIds.includes(data.comparison?.b)) {
        notice($("portable-status"), "Invalid or incompatible scenario. No state changed; use the same underlying strategy and all valid preference fields.", "error"); return;
      }
      ids.forEach(id => { weights[id] = data.weights[id]; });
      ssOn = data.showstoppers; $("ssRule").checked = ssOn;
      $("compare-a").value = data.comparison.a; $("compare-b").value = data.comparison.b;
      drawSliders(); selectedId = data.selectedId; redraw();
      notice($("portable-status"), "Scenario restored against the matching strategy. This changes preferences only, not the saved recommendation.");
    });
  });
})();


(() => {
  let last = null;
  let rankedOnce = false;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion.addEventListener("change", event => {
    if (event.matches) document.getAnimations().forEach(animation => animation.cancel());
  });
  EXT.onSelect.push(seg => {
    $("detail").dataset.selected = seg.id;
    if (last !== null && last !== seg.id && !reducedMotion.matches) $("detail").animate([{ opacity: .7 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    last = seg.id;
  });
  EXT.onRank.push(() => {
    if (rankedOnce && !reducedMotion.matches) $("rank").animate([{ opacity: .75 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
    rankedOnce = true;
  });
})();
