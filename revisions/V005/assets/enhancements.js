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

