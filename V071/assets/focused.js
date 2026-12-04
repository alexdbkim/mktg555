"use strict";
const enabled = name => REFINEMENTS.includes(name);
const fixed = name => FIXES.includes(name);
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const PAGES = ["intro", "beachhead", "learning", "compare", "market", "product", "evidence", "action"];
const PAGE_NAMES = ["Intro", "Beachhead", "What we learned", "Comparison", "Market signals", "Whole product", "Evidence", "First move"];
const STAGES = [
  { id: "innovators", label: "Innovators", title: "Explore what is possible", note: "A technically radical mechanism can justify experimentation. It is not, by itself, proof of disruption or demand from routine-service buyers." },
  { id: "visionaries", label: "Early adopters", title: "Pursue a new advantage", note: "A visionary can accept integration work for a novel result. Pragmatists need a dependable whole product and relevant operating references." },
  { id: "pragmatists", label: "Early majority", title: "Make the complete outcome dependable", note: "The candidate beachhead needs a recurring job, an economic buyer, acceptable workflow economics and comparable references. ONT's stage depends on the application." },
  { id: "conservatives", label: "Late majority", title: "Reduce change and operating risk", note: "Established routines, support and reliable economics matter. Do not infer this stage from funding, publications or device shipments." },
  { id: "skeptics", label: "Laggards", title: "Prefer the established approach", note: "Keeping the current workflow can be rational. An outsourced nanopore result can solve the job without in-house ownership." }
];
const STAGE_X = [80, 225, 480, 655, 825];
const adoptionY = x => 317 - 263 * Math.exp(-Math.pow((x - 520) / 190, 2) / 2);
const stageMotionPreference = matchMedia("(prefers-reduced-motion:reduce)");
let stageAnimationFrame = null;
let radarAnimationFrame = null;
let radarVisual = [];
let radarTotalVisual = [];
let radarSettle = null;
let radarCriteria = "";
let introVideoMessageHandler = null;
const PARTS = [
  { id: "intake", name: "Sample intake & prep", owner: "Customer / service operator", note: "Validate sample requirements, SOPs, staff time and repeat work.", refs: ["R3", "R6"] },
  { id: "sequence", name: "Sequence the sample", owner: "ONT offering; fit to verify", note: "Choose hardware and consumables for the actual recurring job, volume and usable result—not the largest device.", refs: ["R4"] },
  { id: "compute", name: "Compute & basecalling", owner: "ONT software + customer compute", note: "Confirm chemistry/model versions, compute resources, installation and who keeps the workflow running.", refs: ["R5", "R6"] },
  { id: "analysis", name: "Application analysis", owner: "Customer / unresolved provider", note: "Check assembly, annotation or modification analysis against the specific research question and acceptance criteria.", refs: ["R5", "R6", "R7"] },
  { id: "report", name: "Report & integrate", owner: "Customer / partner not yet identified", note: "Define an interpretable accepted result, LIMS/billing fit and responsibility for a failed analysis. No integration partner is fabricated.", refs: ["R3", "R6"] },
  { id: "support", name: "Training & routine support", owner: "ONT + customer; scope unverified", note: "Establish who owns failures, support, turnaround and comparable operating references.", refs: ["R1", "R3"] }
];
const LAYERS = [
  ["Generic", "Native molecules become sequence data. The instrument and flow cell are only the starting point."],
  ["Expected", "A usable answer, reliable sample handling, reporting, predictable turnaround and support. This buyer's expectations must be established."],
  ["Augmented", "Native or long-range context adds value only when it improves this research job beyond what the buyer normally expects."],
  ["Potential", "A packaged core service with billing, reporting, training and peer references. Proposed, not an existing integrated offering."]
];
const state = {
  page: "intro", selected: STRATEGY?.recommendation?.segmentId,
  compareB: Array.isArray(STRATEGY?.segments) ? STRATEGY.segments.find(s => s && typeof s.id==="string" && s.id !== STRATEGY.recommendation?.segmentId)?.id : undefined,
  stage: "pragmatists", map: "curve", barrier: null, layer: 1, buyer: 0, action: 0, challenge: null,
  weights: {}, gates: true, allCriteria: false,
  sourceQuery: "", sourceType: "", sourceSegment: "", sourcePage: 0,
  plans: {}, selectedPart: "intake", app: null
};
const segment = id => STRATEGY.segments.find(s => s.id === id);
const presentation = id => STRATEGY.presentation?.[id] || { short: segment(id).name, job: segment(id).job };
const shortName = id => presentation(id).short;
const source = id => STRATEGY.sources.find(s => s.id === id);
const sourceNumber = id => /^R\d+$/.test(id) ? id.slice(1) : id;
const validScore = n => typeof n === "number" && Number.isFinite(n) && n >= 1 && n <= 5;
const status = text => { $("live-status").textContent = text; };
const tip = text => `data-tip="${escapeHTML(text)}"${enabled("hover-help") ? "" : ` title="${escapeHTML(text)}"`}`;
function safeURL(url) {
  if (typeof url !== "string") return "";
  if (/^https:\/\//i.test(url)) {
    try { const parsed = new URL(url); return parsed.username || parsed.password ? "" : parsed.href; }
    catch { return ""; }
  }
  return /^agent_sources\/[\w.-]+\.md$/.test(url) ? url : "";
}
function citation(id) {
  const record = source(id);
  return record ? `<button type="button" class="citation" data-source="${escapeHTML(id)}" ${tip(record.label)} aria-label="Source ${escapeHTML(sourceNumber(id))}: ${escapeHTML(record.label)}">[${escapeHTML(sourceNumber(id))}]</button>` : '<span class="caption">Source unavailable</span>';
}
const citations = ids => (ids || []).map(citation).join(" ");
function validateData(data) {
  const errors = [], object = value => value && typeof value === "object" && !Array.isArray(value);
  if (!object(data) || !Array.isArray(data.segments) || !Array.isArray(data.criteria) || !Array.isArray(data.sources)) return ["Strategy requires segments, criteria and sources arrays."];
  if (enabled("data-integrity") && (data.meta?.schemaVersion!==2 || !["illustrative","agent-draft","refined"].includes(data.meta?.status))) errors.push("A valid schema-v2 strategy status is required.");
  if (data.segments.length < 2 || !data.criteria.length) errors.push("At least two comparison candidates and one criterion are required.");
  const checkIds = (items, label) => {
    const ids = new Set();
    items.forEach(item => {
      if (!object(item) || typeof item.id !== "string" || !/^[\w-]+$/.test(item.id) || ["__proto__","constructor","prototype"].includes(item.id) || ids.has(item.id)) errors.push(`${label}: invalid, reserved or duplicate ID.`);
      else ids.add(item.id);
    });
    return ids;
  };
  const segmentIds = checkIds(data.segments, "Segment"), criterionIds = checkIds(data.criteria, "Criterion"), sourceIds = checkIds(data.sources, "Source");
  if (errors.length) return errors;
  if (!segmentIds.has(data.recommendation?.segmentId) || typeof data.recommendation?.call !== "string") errors.push("A valid saved recommendation and call are required.");
  if (!Number.isFinite(data.showstopperFloor) || data.showstopperFloor < 1 || data.showstopperFloor > 5) errors.push("Project gate floor must be within 1-5.");
  data.criteria.forEach(c => {
    if (!Number.isInteger(c.weight) || c.weight < 0 || c.weight > 5 || typeof c.showstopper !== "boolean" || typeof c.label !== "string" || typeof c.help !== "string" || !c.help.trim()) errors.push(`Invalid criterion ${c.id}; a visible explanation is required.`);
  });
  data.segments.forEach(s => {
    for (const name of ["name", "job", "alternative"]) if (typeof s[name] !== "string" || !s[name].trim()) errors.push(`${s.id}: ${name} required.`);
    for (const role of ["user", "technical", "economic"]) if (typeof s.roles?.[role] !== "string") errors.push(`${s.id}: ${role} role required, with uncertainty stated.`);
    criterionIds.forEach(id => {
      const score = s.scores?.[id];
      if (!object(score) || (score.s !== null && !validScore(score.s)) || !["assumption","desk","interview"].includes(score.tag) || typeof score.note !== "string" || (score.refs && !score.refs.every(id=>sourceIds.has(id)))) errors.push(`${s.id}/${id}: use a judgment score 1-5 or explicit null with a note.`);
      if (score?.src && !sourceIds.has(score.src)) errors.push(`${s.id}/${id}: missing score source.`);
    });
    if (!Array.isArray(s.gaps) || s.gaps.some(g => !object(g) || typeof g.item !== "string" || !["has", "partner", "missing"].includes(g.status))) errors.push(`${s.id}: valid whole-product gaps required.`);
    if (!Array.isArray(s.evidenceRefs) || s.evidenceRefs.some(id => !sourceIds.has(id))) errors.push(`${s.id}: evidence references must exist.`);
    if (enabled("data-integrity")) {
      for (const key of ["target", "need", "category", "benefit", "alternative", "difference"]) if (typeof s.position?.[key] !== "string") errors.push(`${s.id}: complete positioning required.`);
    }
  });
  data.sources.forEach(s => {
    if (typeof s.label !== "string" || typeof s.url !== "string" || (s.url && !safeURL(s.url))) errors.push(`${s.id}: valid source label and safe URL required.`);
    if (enabled("data-integrity")) for (const key of ["date", "type", "verification", "limitation"]) if (typeof s[key] !== "string") errors.push(`${s.id}: ${key} required.`);
  });
  if (!Array.isArray(data.ignored) || data.ignored.some(v => typeof v !== "string") || typeof data.firstMove !== "string") errors.push("Exclusions and first action required.");
  if (data.applications) {
    const A=data.applications;
    if (!Array.isArray(A.items)||!Array.isArray(A.markers)||!Array.isArray(A.soWhat)||typeof A.question!=="string") errors.push("Applications need question, markers, items and soWhat.");
    else A.items.forEach(a=>{ if(!object(a)||typeof a.id!=="string"||!["crossed","crossing","early","unproven"].includes(a.verdict)||!Array.isArray(a.refs)||a.refs.some(id=>!sourceIds.has(id))||!Array.isArray(a.for)||!Array.isArray(a.against)) errors.push(`Application ${a?.id}: verdict, for/against lists and existing source IDs required.`); });
  }
  if (data.marketSignals) {
    const M=data.marketSignals, refsOk=list=>Array.isArray(list)&&list.every(r=>Array.isArray(r.refs)&&r.refs.every(id=>sourceIds.has(id)));
    if (data.serviceProviders) {const P=data.serviceProviders, ok=l=>Array.isArray(l)&&l.every(r=>Array.isArray(r.refs)&&r.refs.every(id=>sourceIds.has(id))); if(![P.directory,P.roles,P.providers,P.risks,P.outreach].every(ok)) errors.push("Service-provider rows need existing source IDs.");}
    if (!refsOk(M.takeaways)||!refsOk(M.prices)||!refsOk(M.timeline)||!refsOk(M.competitors)||(M.parity&&!refsOk([M.parity]))||!M.channel) errors.push("Market signals rows need existing source IDs.");
  }
  if (data.learning) {const L=data.learning, ok=l=>Array.isArray(l)&&l.every(r=>Array.isArray(r.refs)&&r.refs.every(id=>sourceIds.has(id))); if(!ok(L.concepts)||!ok(L.thinking)||!ok(L.avoided)||!ok([L.scenario,L.positioning])||L.concepts.some(c=>!PAGES.includes(c.go))||(L.strains&&!ok(L.strains.items))) errors.push("Learning entries need existing source IDs and pages.");}
  if (data.knockedDown && (!Array.isArray(data.knockedDown) || data.knockedDown.some(k=>!object(k)||typeof k.label!=="string"||(k.feeds&&!segmentIds.has(k.feeds))||!Array.isArray(k.refs)||k.refs.some(id=>!sourceIds.has(id))))) errors.push("Knocked-down pins need labels, existing segment and source IDs.");
  if (data.adjacencies && (!Array.isArray(data.adjacencies) || data.adjacencies.some(e => !object(e) || !segmentIds.has(e.from) || !segmentIds.has(e.to) || typeof e.label !== "string" || !Array.isArray(e.basis) || e.basis.some(id => !sourceIds.has(id))))) errors.push("Adjacencies require existing segment and source IDs.");
  return errors;
}
function scoreOf(s) {
  const active = STRATEGY.criteria.filter(c => state.weights[c.id] > 0);
  if (!active.length || STRATEGY.criteria.some(c => (c.showstopper || state.weights[c.id]>0) && !validScore(s.scores[c.id]?.s))) return null;
  return active.reduce((sum, c) => sum + s.scores[c.id].s * state.weights[c.id], 0) / active.reduce((sum, c) => sum + state.weights[c.id], 0);
}
function assess(s) {
  const failed = STRATEGY.criteria.filter(c => c.showstopper && validScore(s.scores[c.id]?.s) && s.scores[c.id].s <= STRATEGY.showstopperFloor);
  const unknown = STRATEGY.criteria.filter(c => (c.showstopper || state.weights[c.id] > 0) && !validScore(s.scores[c.id]?.s));
  return { s, score: scoreOf(s), failed, unknown, excluded: state.gates && failed.length > 0 };
}
function ranking() {
  return STRATEGY.segments.map(assess).sort((a, b) =>
    ((a.excluded ? 2 : a.unknown.length ? 1 : 0) - (b.excluded ? 2 : b.unknown.length ? 1 : 0)) ||
    ((b.score ?? -1) - (a.score ?? -1)) || a.s.id.localeCompare(b.s.id));
}
function rankingMessage() {
  const rows = ranking().filter(row => !row.excluded && !row.unknown.length && row.score !== null);
  let message;
  if (Object.values(state.weights).every(w => w === 0)) message = "No ranking: all weights are zero.";
  else if (!rows.length) message = "No assessable candidate survives. Unknown evidence is not neutral.";
  else {
    const leaders = rows.filter(r => Math.abs(r.score - rows[0].score) < 1e-9);
    message = leaders.length > 1 ? `Scenario tie: ${leaders.map(r => shortName(r.s.id)).join(" and ")}. No sole winner.` :
      `Scenario leader: ${shortName(rows[0].s.id)}. ${rows[0].s.id === STRATEGY.recommendation.segmentId ? "Matches" : "Differs from"} the saved hypothesis.`;
  }
  return message + (state.gates ? "" : " Gates OFF: diagnostic only.") + " Scores are judgments, not evidence confidence.";
}
function preserveFocus(render) {
  const id = document.activeElement?.id;
  hideTooltip();
  render();
  if (id && $(id)) {
    let target=$(id);
    if (fixed("pager-focus") && target.disabled && ["source-next","source-prev"].includes(id)) target=$(id==="source-next"?"source-prev":"source-next");
    if (target && !target.disabled) target.focus({ preventScroll: true });
  }
}
let tooltipAnchor = null, pinnedHelp = false, dismissedAnchor = null, focusHelp = false;
function hideTooltip() {
  if (tooltipAnchor) tooltipAnchor.removeAttribute("aria-describedby");
  $("tooltip").hidden = true; tooltipAnchor = null; pinnedHelp = false; focusHelp=false;
}
function positionTooltip() {
  if (!tooltipAnchor || !tooltipAnchor.isConnected) { hideTooltip(); return; }
  const rect = tooltipAnchor.getBoundingClientRect(), box = $("tooltip");
  box.style.maxWidth = `${Math.min(320, innerWidth - 24)}px`;
  const size = box.getBoundingClientRect();
  box.style.left = `${Math.max(12, Math.min(innerWidth - size.width - 12, rect.left))}px`;
  const below = rect.bottom + 9, above = rect.top - size.height - 9;
  box.style.top = `${Math.max(10, fixed("help-dismissal") && above>=10 ? above : below + size.height < innerHeight - 10 ? below : above)}px`;
}
function showTooltip(anchor, pin = false, fromFocus = false) {
  if (!enabled("hover-help") || !anchor?.dataset.tip || dismissedAnchor === anchor) return;
  if (pinnedHelp && tooltipAnchor !== anchor && !(fixed("help-switch") && pin)) return;
  if (tooltipAnchor !== anchor) hideTooltip();
  tooltipAnchor = anchor; pinnedHelp = pin || pinnedHelp; focusHelp=fromFocus;
  if (fixed("modal-help")) {
    const parent=$("detail-dialog").open?$("detail-dialog"):document.body;
    if ($("tooltip").parentNode!==parent) parent.append($("tooltip"));
  }
  $("tooltip").textContent = anchor.dataset.tip; $("tooltip").hidden = false;
  anchor.setAttribute("aria-describedby", "tooltip"); positionTooltip();
}
let dialogOpener = null;
let dialogFrames=[];
function openDialog(title, content, opener) {
  if (fixed("dialog-back") && $("detail-dialog").open) dialogFrames.push({html:$("dialog-body").innerHTML,sourceId:opener?.dataset.source});
  hideTooltip(); if (!$("detail-dialog").open) dialogOpener = opener;
  $("dialog-body").innerHTML = `<p class="eyebrow">Inspect the reasoning</p><h2 id="dialog-title">${escapeHTML(title)}</h2>${content}`;
  if (!$("detail-dialog").open) $("detail-dialog").showModal();
  if (fixed("dialog-back")) $("dialog-back").hidden=!dialogFrames.length;
}
function backDialog() {
  if (!dialogFrames.length) return;
  hideTooltip();
  const frame=dialogFrames.pop();$("dialog-body").innerHTML=frame.html;
  $("dialog-back").hidden=!dialogFrames.length;
  const target=frame.sourceId?$("dialog-body").querySelector(`[data-source="${frame.sourceId}"]`):null;
  (target||$("dialog-close")).focus();
}
function showSource(id, opener) {
  const record = source(id);
  if (!record) { status("Source unavailable. No citation has been invented."); return; }
  const url = safeURL(record.url);
  openDialog(`[${sourceNumber(id)}] ${record.label}`,
    `<span class="source-type">${escapeHTML(record.type || "Research context")}</span><p><strong>Verification:</strong> ${escapeHTML(record.verification || "Not independently checked.")}</p><p><strong>Limit:</strong> ${escapeHTML(record.limitation || "Not proof of market-wide demand.")}</p>${enabled("source-provenance") ? `<p><strong>Supports:</strong> ${escapeHTML(record.supports || "Context, not validation of a numerical judgment.")}</p><p><strong>Date:</strong> ${escapeHTML(record.date)}</p>` : ""}<p>${url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">Open the original source</a>` : id === "I1" ? "Interview notes are included in the written package; no recording or transcript is available." : "No external source link is available."}</p><p class="caption">Numbers follow the checkpoint reference list. A vendor offering can document availability without independently proving buyer value.</p>`, opener);
}
function fillSelect(id, value, includeAll = false) {
  $(id).innerHTML = (includeAll ? '<option value="">All candidates</option>' : "") + STRATEGY.segments.map(s => `<option value="${escapeHTML(s.id)}">${escapeHTML(shortName(s.id))}</option>`).join("");
  $(id).value = value;
}
function routeFromHash() {
  const [page, query = ""] = location.hash.slice(1).split("?");
  if (!page) return { page: "intro", selected: state.selected };
  if (page==="main" && fixed("skip-link")) return {page:state.page,selected:state.selected,compareB:state.compareB};
  if (!PAGES.includes(page)) { status("Unknown page address. Showing the intro page."); return { page: "intro", selected: state.selected }; }
  const params=new URLSearchParams(query),id=params.get("segment"),against=params.get("against");
  const selected=id&&segment(id)?id:state.selected;
  const compareB=fixed("comparison-link")&&against&&segment(against)?against:state.compareB!==selected?state.compareB:STRATEGY.segments.find(s=>s.id!==selected).id;
  return { page, selected, compareB };
}
function hashFor(page) {
  return `#${page}${enabled("shared-context")?"?segment="+encodeURIComponent(state.selected)+(fixed("comparison-link")?"&against="+encodeURIComponent(state.compareB):""):""}`;
}
function restoreSelection(route) {
  if(route.selected!==state.selected)selectSegment(route.selected,false);
  if(fixed("comparison-link")&&route.compareB&&route.compareB!==state.compareB){state.compareB=route.compareB;$("compare-b").value=state.compareB;renderCompare();}
}
function navigate(page, push = true, focus = true) {
  if (!PAGES.includes(page)) return;
  if (page!=="beachhead") stopStageAnimation();
  if (page!=="compare") finishRadarAnimation();
  if (page!=="intro") closeIntroVideo();
  hideTooltip(); if ($("detail-dialog").open) $("detail-dialog").close();
  state.page = page;
  document.querySelectorAll(".page").forEach(el => { el.hidden = el.id !== `page-${page}`; });
  if (page==="beachhead") {drawChart();renderCandidates();renderBarriers();renderCrossing();}
  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  const index = PAGES.indexOf(page);
  $("page-position").textContent = `${index + 1} / ${PAGES.length} · ${PAGE_NAMES[index]}`;
  $("page-previous").disabled = index === 0; $("page-next").disabled = index === PAGES.length - 1;
  $("page-next").textContent = index === PAGES.length - 1 ? "End of guide" : `Next: ${PAGE_NAMES[index + 1]}`;
  if (push) history.pushState(null, "", hashFor(page));
  if (fixed("sticky-nav")) $("main").style.scrollMarginTop=(document.querySelector(".page-nav").getBoundingClientRect().height+12)+"px";
  if (focus) { $(`heading-${page}`).focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "auto" }); }
  status(`${PAGE_NAMES[index]}, page ${index + 1} of ${PAGES.length}.`); updateContext();
  if (page==="intro"&&!stageMotionPreference.matches) playIntroVideo(true);
}
function updateContext() {
  if (fixed("comparison-link")) document.querySelectorAll(".page-nav [data-page]").forEach(link=>{link.href=hashFor(link.dataset.page);});
  if (!enabled("shared-context")) return;
  $("context-ribbon").hidden = state.page==="intro"||state.page==="beachhead";
  if ($("context-ribbon").hidden) return;
  $("context-ribbon").className = "context-ribbon";
  $("context-ribbon").innerHTML = `<span>Exploring <strong>${escapeHTML(shortName(state.selected))}</strong></span><span>Saved hypothesis: <strong>${escapeHTML(shortName(STRATEGY.recommendation.segmentId))}</strong> · Evidence as of ${escapeHTML(STRATEGY.meta?.evidenceDate||"unknown")}; exploring never changes it</span>`;
}
function selectSegment(id, updateURL = true) {
  if (!segment(id)) { status("Candidate unavailable."); return; }
  const previous=state.selected;
  state.selected = id; $("compare-a").value = id; $("product-segment").value = id;
  if (state.compareB===id) {
    state.compareB=previous!==id?previous:STRATEGY.segments.find(s=>s.id!==id).id;
    $("compare-b").value=state.compareB;
  }
  preserveFocus(() => { renderCandidates(); drawChart(); renderCompare(); renderProduct(); renderBuyer(); });
  updateContext();
  if (updateURL && enabled("shared-context")) history.replaceState(null, "", hashFor(state.page));
  status(`${shortName(id)} selected across the guide; compared with ${shortName(state.compareB)}. Saved hypothesis unchanged.`);
}
function icon(id) {
  const drawing = { core: '<path d="M3 19V6l9-4 9 4v13M7 9h2m6 0h2M7 13h2m6 0h2M10 19v-3h4v3"/>', biopharma: '<path d="M9 3v6L4 19h16L15 9V3M8 3h8M7 14h10"/>', methyl: '<path d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9M8 6h8M8 18h8"/>', small: '<path d="M4 8h16v12H4zM8 8V4h8v4M9 14h6"/>' };
  return `<span class="seg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${drawing[id] || drawing.core}</svg></span>`;
}
function renderCandidates() {
  $("candidate-cards").innerHTML = STRATEGY.segments.map(s => {
    const value = scoreOf(s), assessment = assess(s);
    const p = presentation(s.id), baseline = s.id === STRATEGY.recommendation.segmentId;
    return `<article class="candidate${s.id===state.selected?" is-selected":""}" data-segment="${escapeHTML(s.id)}" aria-labelledby="candidate-name-${escapeHTML(s.id)}">
      <button type="button" id="candidate-${escapeHTML(s.id)}" class="candidate-select" data-segment="${escapeHTML(s.id)}" aria-pressed="${s.id===state.selected}" aria-describedby="candidate-summary-${escapeHTML(s.id)}" ${tip(`${s.name}. ${s.job} ${assessment.excluded?"Screened out only under the illustrative project scores.":"Buyer roles and scores are unverified judgments."}`)}>
        <span class="candidate-context">${baseline?"Working hypothesis":"Alternative candidate"}</span>
        ${enabled("scout-cards")?icon(s.id):""}<span id="candidate-name-${escapeHTML(s.id)}" class="candidate-name">${escapeHTML(p.short)}</span>
        ${enabled("scout-cards")?`<span class="candidate-score">${value===null?"Score not assessed":"Score "+value.toFixed(2)+" / 5"}</span>`:""}
      </button>
      <p id="candidate-summary-${escapeHTML(s.id)}" class="candidate-job">${escapeHTML(baseline?STRATEGY.recommendation.short||STRATEGY.recommendation.call:p.job)}</p>
      <p class="candidate-question"><strong>To validate</strong><span>${escapeHTML(p.question||s.scores.target.note)}</span></p>
      ${assessment.excluded?'<span class="candidate-badge">Ownership counterexample</span>':""}
      <div class="candidate-links">${baseline?'<button type="button" class="text-button" data-full-call="1">Full reasoning</button>':""}<button type="button" class="text-button" data-evidence-for="${escapeHTML(s.id)}">Sources (${s.evidenceRefs.length})</button></div>
      <p class="caption">${baseline?"A hypothesis, not a proven winner.":"Saved recommendation has not changed."}</p>
    </article>`;
  }).join("");
}
function svgText(text, x, y, max = 24, color = "#315b6d", size = 12) {
  const words = text.split(" "), lines = []; let line = "";
  words.forEach(word => { if ((line + " " + word).trim().length > max && line) { lines.push(line); line = word; } else line = (line + " " + word).trim(); });
  if (line) lines.push(line);
  return lines.map((value, i) => `<text x="${x}" y="${y + i * (size + 5)}" text-anchor="middle" font-size="${size}" fill="${color}">${escapeHTML(value)}</text>`).join("");
}
const mapTabs = () => `<div class="segmented"><button data-map="curve" type="button" aria-pressed="${state.map==="curve"}">Adoption</button>${STRATEGY.applications?`<button data-map="apps" type="button" aria-pressed="${state.map==="apps"}">By application</button>`:""}<button data-map="pins" type="button" aria-pressed="${state.map==="pins"}">Next pins</button></div>`;
const VERDICTS = { crossed: { label: "Crossed", cls: "v-crossed" }, crossing: { label: "In the chasm", cls: "v-crossing" }, early: { label: "Early market", cls: "v-early" }, unproven: { label: "Not established", cls: "v-unproven" } };
const APPLICATION_BANDS = { unproven: [55, 150], early: [165, 285], crossing: [362, 362], crossed: [455, 600] };
const MARKS = { yes: ["✓", "Met"], partial: ["◐", "Partly met"], no: ["✗", "Not met"], unknown: ["?", "Unknown"] };
const appById = id => (STRATEGY.applications?.items || []).find(a => a.id === id);
const orderedApplications = () => Object.keys(APPLICATION_BANDS).flatMap(verdict => (STRATEGY.applications?.items || []).filter(a => a.verdict === verdict));
const curveY = x => 237 - 183 * Math.exp(-Math.pow((x - 520) / 190, 2) / 2);
function drawApps() {
  const svg = $("chasm-chart"), applications = orderedApplications();
  svg.setAttribute("viewBox", "0 0 900 320");
  $("map-tabs").innerHTML = mapTabs();
  const path = (start, end) => { let d = ""; for (let x = start; x <= end; x += 5) d += `${x === start ? "M" : "L"}${x},${curveY(x).toFixed(1)} `; return d; };
  const groups = {}; applications.forEach(a => (groups[a.verdict] ||= []).push(a));
  let g = `<path d="${path(340,875)} L875 245 L340 245Z" fill="#eaf7fb"/><path d="${path(35,300)}" fill="none" stroke="#80aeba" stroke-width="3"/><path d="${path(340,875)}" fill="none" stroke="#007fa8" stroke-width="3"/><line x1="35" y1="245" x2="875" y2="245" stroke="#d6e5eb"/><rect x="303" y="30" width="34" height="215" fill="#014366" rx="3"/><text x="321" y="139" fill="#fff" text-anchor="middle" font-size="11" letter-spacing="2" transform="rotate(-90 321 139)">THE CHASM</text><text x="165" y="20" fill="#526d79" text-anchor="middle" font-size="11">EARLY MARKET</text><text x="590" y="20" fill="#014366" text-anchor="middle" font-size="11">MAINSTREAM / PRAGMATISTS</text>`;
  Object.entries(groups).forEach(([verdict, items]) => {
    const [x0, x1] = APPLICATION_BANDS[verdict] || APPLICATION_BANDS.unproven;
    items.forEach((a, i) => {
      const x = items.length === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (items.length - 1);
      const top = verdict === "crossing" ? 70 + i * 52 : curveY(x) - 8 - (i % 2) * 30;
      const n = applications.indexOf(a) + 1, sel = state.app === a.id;
      g += `<g class="chart-node" id="app-node-${a.id}" role="button" tabindex="0" data-app="${a.id}" aria-pressed="${sel}" aria-label="${escapeHTML(a.name)}: ${escapeHTML(VERDICTS[a.verdict].label)}"><circle cx="${x}" cy="${top}" r="${sel ? 15 : 12}" class="app-dot ${VERDICTS[a.verdict].cls}${a.inScope ? "" : " out-scope"}"/><text x="${x}" y="${top + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${n}</text></g>`;
    });
  });
  svg.innerHTML = g; installChartButtons(); $("stage-controls").innerHTML = "";
  renderAppDetail();
}
function renderAppDetail() {
  const A = STRATEGY.applications, a = appById(state.app);
  const legend = orderedApplications().map((x, i) => `<button type="button" class="app-chip" data-app="${x.id}" aria-pressed="${state.app === x.id}"><span class="app-num ${VERDICTS[x.verdict].cls}">${i + 1}</span>${escapeHTML(x.short || x.name)}</button>`).join("");
  $("stage-detail").innerHTML = `<div class="app-legend">${legend}</div>` + (a ? `<p><strong>${escapeHTML(a.name)}.</strong> ${escapeHTML(a.summary)} ${citations(a.refs)}</p>` : `<p class="caption">${escapeHTML(A.chartNote)}</p>`);
}
function renderCrossing() {
  const A = STRATEGY.applications, box = $("app-crossing");
  if (!A || !box) return;
  const head = A.markers.map(m => `<th scope="col"><button type="button" class="th-help" data-marker="${m.id}" ${tip(m.help)}>${escapeHTML(m.label)}</button></th>`).join("");
  const rows = orderedApplications().map((a, i) => `<tr class="${state.app === a.id ? "row-selected" : ""}"><th scope="row"><button type="button" class="app-row" data-app-open="${a.id}"><span class="app-num ${VERDICTS[a.verdict].cls}">${i + 1}</span>${escapeHTML(a.name)}</button>${a.inScope ? "" : '<span class="scope-tag">outside project scope</span>'}</th><td><span class="verdict ${VERDICTS[a.verdict].cls}">${escapeHTML(VERDICTS[a.verdict].label)}</span></td>${A.markers.map(m => { const v = a.markers[m.id] || "unknown"; return `<td class="mark mark-${v}"><span aria-hidden="true">${MARKS[v][0]}</span><span class="sr-only">${MARKS[v][1]}</span></td>`; }).join("")}<td>${citations(a.refs.slice(0, 3))}</td></tr>`).join("");
  box.innerHTML = `<div class="section-caption"><h2 id="heading-crossing">${escapeHTML(A.question)}</h2></div><p class="crossing-lede">${escapeHTML(A.framing)}</p><div class="table-wrap market-panel"><table class="signal-table crossing-table"><caption>Moore's markers of a crossed niche, by application (team judgments from cited evidence)</caption><thead><tr><th scope="col">Application</th><th scope="col">Verdict</th>${head}<th scope="col">Key sources</th></tr></thead><tbody>${rows}</tbody></table></div><div class="signal-grid so-what">${A.soWhat.map(s => `<article class="signal-card"><span class="lens-tag">${escapeHTML(s.lens)}</span><p>${escapeHTML(s.text)}</p><p class="caption">${citations(s.refs)}</p></article>`).join("")}</div>`;
}
function openApp(id, opener) {
  const a = appById(id); if (!a) return;
  state.app = id;
  const markers = STRATEGY.applications.markers.map(m => { const v = a.markers[m.id] || "unknown"; return `<li><span class="mark mark-${v}">${MARKS[v][0]}</span> <strong>${escapeHTML(m.label)}:</strong> ${escapeHTML(MARKS[v][1])}</li>`; }).join("");
  openDialog(`${a.name}: ${VERDICTS[a.verdict].label}`, `<p>${escapeHTML(a.summary)}</p><ul class="marker-list">${markers}</ul><h3>Evidence it has crossed</h3><ul>${a.for.map(x => `<li>${escapeHTML(x)}</li>`).join("")}</ul><h3>Evidence against, or gaps</h3><ul>${a.against.map(x => `<li>${escapeHTML(x)}</li>`).join("")}</ul>${a.nextPin ? `<p><strong>What it means for the beachhead:</strong> ${escapeHTML(a.nextPin)}</p>` : ""}<p class="caption">${a.inScope ? "" : "Outside this research-use project's scope; shown because it shows where ONT has already crossed. "}Sources: ${citations(a.refs)}</p>`, opener);
  preserveFocus(renderCrossing);
}
function drawChart() {
  stopStageAnimation();
  const svg = $("chasm-chart");
  const showPins = enabled("next-pin-map") && state.map === "pins";
  const showApplications = state.map === "apps" && Boolean(STRATEGY.applications);
  svg.toggleAttribute("hidden", showPins);
  $("pin-roadmap").hidden = !showPins;
  $("heading-chart").textContent = showPins ? "Build on trust. Choose the next pin." : showApplications ? "Where each application stands" : "The leap to routine use";
  $("chart-caveat").textContent = showPins ? "Scores are weighted team judgments out of 5, not confidence or adoption rates. The steps show proposed expansion, not score order." : "Conceptual visualization. Not measured ONT market share or an adoption forecast.";
  $("beachhead-scouting").hidden = !showPins;
  $("beachhead-deepdives").hidden = showPins;
  $("adoption-checklist").hidden = showPins || showApplications;
  $("application-analysis").hidden = !showApplications;
  if (showPins) { drawPins(); return; }
  if (showApplications) { drawApps(); return; }
  svg.setAttribute("viewBox","0 0 900 320");
  $("map-tabs").innerHTML = enabled("next-pin-map") ? mapTabs() : "";
  if (!enabled("adoption-curve")) {
    svg.innerHTML = `<rect x="30" y="30" width="260" height="230" rx="12" fill="#edf6f9"/><rect x="305" y="30" width="90" height="230" rx="5" fill="#014366"/>${svgText("Early applications",160,65,25)}${svgText("The chasm",350,140,10,"#fff",15)}${svgText("Routine research jobs",640,65,25)}${STRATEGY.segments.map((s,i) => `<g class="chart-node" id="chart-${s.id}" role="button" tabindex="0" data-segment="${s.id}" ${tip(s.job)} aria-label="${escapeHTML(s.name)}"><circle cx="${480+i%2*270}" cy="${125+Math.floor(i/2)*100}" r="25" fill="${s.id===state.selected?"#007fa8":"#d7edf5"}"/>${svgText(shortName(s.id),480+i%2*270,170+Math.floor(i/2)*100,24)}</g>`).join("")}`;
    $("stage-detail").textContent = "A promising application is not yet a dependable routine workflow.";
    installChartButtons();
    return;
  }
  svg.setAttribute("viewBox","0 0 900 400");
  const path = (start, end) => {
    let d = "";
    for (let x = start; x <= end; x += 5) { d += `${x === start ? "M" : "L"}${x},${adoptionY(x).toFixed(1)} `; }
    return d;
  };
  let graph = `<defs><linearGradient id="curve-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cd3e9" stop-opacity=".55"/><stop offset="1" stop-color="#eaf7fb" stop-opacity=".2"/></linearGradient></defs><path d="${path(340,875)} L875 325 L340 325Z" fill="url(#curve-wash)"/><path d="${path(35,300)}" fill="none" stroke="#80aeba" stroke-width="3"/><path d="${path(340,875)}" fill="none" stroke="#007fa8" stroke-width="3"/><line x1="35" y1="325" x2="875" y2="325" stroke="#d6e5eb"/><rect x="303" y="30" width="34" height="295" fill="#014366" rx="3"/><text x="321" y="179" fill="#fff" text-anchor="middle" font-size="11" letter-spacing="2" transform="rotate(-90 321 179)">THE CHASM</text><text x="165" y="20" fill="#526d79" text-anchor="middle" font-size="11">EXPERIMENTAL / VISIONARY</text><text x="590" y="20" fill="#014366" text-anchor="middle" font-size="11">ROUTINE USE / PRAGMATISTS</text>`;
  STAGES.forEach((stage, i) => {
    const x = STAGE_X[i], y = adoptionY(x), selected = state.stage===stage.id;
    const label=`<g class="stage-label" font-weight="${selected?700:400}"><rect class="stage-label-bg" x="${x-65}" y="341" width="130" height="38" rx="16"/>${svgText(stage.label,x,364,19,"#536b76",14)}</g>`;
    graph += `<g class="chart-node adoption-stage${selected?" is-selected":""}" id="stage-${stage.id}" role="button" tabindex="0" data-stage="${stage.id}" aria-pressed="${selected}" aria-label="${escapeHTML(stage.label)}: ${escapeHTML(stage.note)}" ${tip(stage.note)}><circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#007fa8" stroke-width="2"/>${label}</g>`;
  });
  const selectedX=STAGE_X[STAGES.findIndex(stage=>stage.id===state.stage)];
  graph += `<circle id="adoption-marker" cx="${selectedX}" cy="${adoptionY(selectedX)}" r="10" fill="#014366" stroke="#007fa8" stroke-width="2" aria-hidden="true" pointer-events="none"/>`;
  svg.innerHTML = graph;
  installChartButtons();
  $("stage-controls").innerHTML = "";
  renderStage();
}
function renderStage() {
  const stage = STAGES.find(s => s.id === state.stage);
  $("stage-detail").innerHTML = `<strong>${escapeHTML(stage.title)}.</strong> ${escapeHTML(stage.note)}`;
  document.querySelectorAll("[data-stage]").forEach(node => node.setAttribute("aria-pressed", String(node.dataset.stage === state.stage)));
  document.querySelectorAll(".adoption-stage").forEach((node,i)=>{
    const selected=STAGES[i].id===state.stage;
    node.classList.toggle("is-selected",selected);
    node.querySelector(".stage-label").setAttribute("font-weight",selected?"700":"400");
  });
}
function stopStageAnimation() {
  if (stageAnimationFrame!==null) cancelAnimationFrame(stageAnimationFrame);
  stageAnimationFrame=null;
  $("stage-detail").style.opacity="";
}
function selectStage(id) {
  const index=STAGES.findIndex(stage=>stage.id===id);
  if (index===-1) {status("Adoption stage unavailable.");return;}
  if (state.stage===id) return;
  const marker=$("adoption-marker"),detail=$("stage-detail");
  const previousHTML=detail.innerHTML;
  stopStageAnimation();
  hideTooltip();
  state.stage=id;
  status(STAGES[index].title);
  if (!marker) {preserveFocus(drawChart);return;}
  const from=Number(marker.getAttribute("cx")),to=STAGE_X[index];
  renderStage();
  if (stageMotionPreference.matches) {
    marker.setAttribute("cx",to);
    marker.setAttribute("cy",adoptionY(to));
    return;
  }
  const nextHTML=detail.innerHTML,started=performance.now();
  detail.innerHTML=previousHTML;
  let textSwitched=false;
  const tick=now=>{
    const elapsed=now-started,progress=Math.min(elapsed/540,1);
    const eased=(1-Math.cos(Math.PI*progress))/2;
    const x=from+(to-from)*eased;
    marker.setAttribute("cx",x);
    marker.setAttribute("cy",adoptionY(x));
    const textProgress=Math.min(elapsed/260,1);
    if (textProgress>=.5&&!textSwitched) {detail.innerHTML=nextHTML;textSwitched=true;}
    detail.style.opacity=String(Math.abs(1-2*textProgress));
    if (progress<1) stageAnimationFrame=requestAnimationFrame(tick);
    else {stageAnimationFrame=null;detail.style.opacity="";}
  };
  stageAnimationFrame=requestAnimationFrame(tick);
}
function pinCard(s) {
  const score = scoreOf(s), screened = assess(s).excluded;
  const description = {
    core: "Consultation, difficult samples and raw data.",
    biopharma: "Research construct and AAV checks.",
    methyl: "Expand after modified-base accuracy earns trust.",
    small: "Buy a usable result without owning a sequencer."
  }[s.id] || presentation(s.id).job;
  return `<button type="button" id="pin-${escapeHTML(s.id)}" class="pin-node${s.id===STRATEGY.recommendation.segmentId?" is-beachhead":""}${screened?" is-screened":""}" data-segment="${escapeHTML(s.id)}" aria-pressed="${state.selected===s.id}" aria-label="${escapeHTML(s.name)}. ${score===null?"Score not assessed":"Score "+score.toFixed(2)+" out of 5"}. ${screened?"Ownership counterexample. ":""}Explore this candidate." ${tip(s.job)}>
    <span class="pin-score"><span>Score</span><strong>${score===null?"?":score.toFixed(2)}</strong><span>${score===null?"Not assessed":"out of 5"}</span></span>
    <span class="pin-node-copy"><strong>${escapeHTML(shortName(s.id))}</strong><span>${escapeHTML(description)}</span>${screened?'<span class="pin-screened-label">Ownership counterexample</span>':""}</span>
  </button>`;
}
function drawPins() {
  const baseline = segment(STRATEGY.recommendation.segmentId);
  const paths = (STRATEGY.adjacencies || []).map((edge,index)=>({edge,index})).sort((a,b)=>(a.edge.order||a.index+1)-(b.edge.order||b.index+1));
  const followons = new Set(paths.map(({edge})=>edge.to));
  const alternatives = STRATEGY.segments.filter(s=>s.id!==baseline.id&&!followons.has(s.id));
  const crossed = (STRATEGY.knockedDown || []).map((k,i)=>`<button type="button" id="pin-crossed-${escapeHTML(k.id)}" class="pin-crossed" data-knocked="${i}" ${tip(k.link)}>
    <span class="pin-crossed-icon" aria-hidden="true">&#10003;</span><strong>${escapeHTML(k.label)}</strong><span>${escapeHTML(k.via)}</span>
    <span class="pin-reference">${k.feeds?"Trust carries to "+escapeHTML(shortName(k.feeds))+" &rarr;":"Separate pathway; no direct core link"}</span>
  </button>`).join("");
  const next = paths.map(({edge,index})=>{
    const leverage = edge.leverage.split(":")[0];
    const label = leverage==="Whole-product leverage" ? "Reuse the workflow" : leverage==="Word-of-mouth leverage" ? "Add an application" : leverage;
    return `<article class="pin-followon">
      <button type="button" class="pin-link" data-edge="${index}" aria-label="Explore proposed path: ${escapeHTML(edge.label)}" ${tip(edge.extra)}><span class="pin-step-number">${edge.order||index+1}</span><span class="pin-link-copy"><strong>${escapeHTML(label)}</strong><span>From ${escapeHTML(shortName(edge.from))}</span></span><span class="pin-link-arrow" aria-hidden="true">&rarr;</span></button>
      ${pinCard(segment(edge.to))}
    </article>`;
  }).join("");
  $("map-tabs").innerHTML = mapTabs();
  $("chart-button-layer")?.remove();
  $("pin-roadmap").innerHTML=`<svg id="pin-connections" class="pin-connections" aria-hidden="true"></svg><div class="pin-roadmap-grid">
    <section class="pin-lane pin-history"><h3><span class="pin-lane-dot crossed" aria-hidden="true"></span>Already crossed</h3><p class="pin-lane-note">Partners delivered the whole product.</p><div class="pin-history-list">${crossed||'<p class="caption">No crossed applications recorded.</p>'}</div></section>
    <section class="pin-lane pin-focus"><h3><span class="pin-lane-dot" aria-hidden="true"></span>Proposed beachhead</h3><p class="pin-lane-note">Focus the next market-entry effort.</p>${pinCard(baseline)}${alternatives.length?`<div class="pin-alternatives"><p class="pin-other-heading">Not the next ownership target</p>${alternatives.map(pinCard).join("")}</div>`:""}</section>
    <section class="pin-lane pin-next"><h3><span class="pin-lane-dot conditional" aria-hidden="true"></span>Then expand</h3><p class="pin-lane-note">Proposed steps, not a ranking.</p><div class="pin-followon-list">${next||'<p class="caption">No follow-on path proposed.</p>'}</div></section>
  </div>`;
  $("stage-controls").innerHTML="";
  $("stage-detail").innerHTML='<p class="pin-roadmap-help">Select a scored card to explore the segment. Select a step arrow or a crossed application to inspect its reasoning and sources.</p>';
  drawPinConnections();
}
function drawPinConnections() {
  const map = $("pin-roadmap"), svg = $("pin-connections");
  if (!svg || map.hidden || state.page!=="beachhead") return;
  const bounds = map.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
  let graph = '<defs><marker id="pin-connection-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#007fa8"/></marker></defs>';
  const connect = (fromId,toId,order) => {
    const from = $(fromId)?.getBoundingClientRect(), to = $(toId)?.getBoundingClientRect();
    if (!from || !to) return;
    const horizontal = to.left-from.right>=12;
    if (!horizontal && to.top<from.bottom) return;
    const y1=from.top-bounds.top+from.height/2, y2=to.top-bounds.top+to.height/2;
    const x1=(horizontal||order?from.right+3:from.left-3)-bounds.left;
    const x2=(horizontal?to.left-5:order?to.right+5:to.left-5)-bounds.left;
    const track=horizontal?(x1+x2)/2:order?bounds.width-(order===1?8:22):10;
    const labelX=(x1+6*track+x2)/8;
    graph+=`<g class="pin-connection" data-from="${escapeHTML(fromId)}" data-to="${escapeHTML(toId)}"><path d="M${x1},${y1} C${track},${y1} ${track},${y2} ${x2},${y2}" marker-end="url(#pin-connection-arrow)"/>${order?`<circle cx="${labelX}" cy="${(y1+y2)/2}" r="9"/><text x="${labelX}" y="${(y1+y2)/2+4}" text-anchor="middle">${order}</text>`:""}</g>`;
  };
  (STRATEGY.knockedDown||[]).forEach(k=>{if(k.feeds)connect("pin-crossed-"+k.id,"pin-"+k.feeds);});
  (STRATEGY.adjacencies||[]).forEach((edge,i)=>connect("pin-"+edge.from,"pin-"+edge.to,edge.order||i+1));
  svg.innerHTML=graph;
}
function installChartButtons() {
  if (!fixed("chart-buttons")) return;
  const svg=$("chasm-chart"),wrap=$("chart-wrap");
  $("chart-button-layer")?.remove();
  const layer=document.createElement("div");layer.id="chart-button-layer";layer.className="chart-button-layer";
  const view=svg.viewBox.baseVal;
  svg.querySelectorAll(".chart-node").forEach(node=>{
    const box=node.getBBox(),button=document.createElement("button");
    button.type="button";button.id=node.id;button.className="chart-hit";
    for(const [key,value] of Object.entries(node.dataset))button.dataset[key]=value;
    if (button.dataset.stage) {
      button.addEventListener("pointerenter",()=>node.classList.add("is-hovered"));
      button.addEventListener("pointerleave",()=>node.classList.remove("is-hovered"));
      button.addEventListener("focus",()=>node.classList.add("is-focused"));
      button.addEventListener("blur",()=>node.classList.remove("is-focused"));
    }
    button.setAttribute("aria-label",node.getAttribute("aria-label")||node.textContent);
    if(node.hasAttribute("aria-pressed"))button.setAttribute("aria-pressed",node.getAttribute("aria-pressed"));
    button.style.cssText=`left:${box.x/view.width*100}%;top:${box.y/view.height*100}%;width:${box.width/view.width*100}%;height:${box.height/view.height*100}%;`;
    node.removeAttribute("id");node.removeAttribute("role");node.removeAttribute("tabindex");node.removeAttribute("aria-label");node.removeAttribute("aria-pressed");
    for(const key of Object.keys(node.dataset))delete node.dataset[key];
    node.classList.remove("chart-node");node.setAttribute("aria-hidden","true");
    layer.append(button);
  });
  svg.setAttribute("role","img");wrap.append(layer);
}
function renderBarriers() {
  if (!enabled("barrier-bridge")) return;
  const barriers = [
    ["target", "Buyer", "Who can approve the purchase? A scientist's interest does not identify a budget holder."],
    ["reason", "Recurring job", "Which repeated costly problem creates an immediate reason to change? One example is not demand prevalence."],
    ["whole", "Complete workflow", "Which prep, compute, reporting and support pieces must work together for an accepted result?"],
    ["compete", "Credible alternative", "When is local ownership preferable to keeping the workflow or buying an outsourced result?"]
  ];
  const icons = {
    target: '<circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
    reason: '<path d="M4 8a9 9 0 1 1-1 7M3 4v5h5M12 7v5l3 2"/>',
    whole: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M10 6h5a3 3 0 0 1 3 3v5M14 18H9a3 3 0 0 1-3-3v-5"/>',
    compete: '<path d="M12 21V11L5 4M12 11l7-7M4 9V4h5M15 4h5v5"/>'
  };
  $("barrier-strip").innerHTML = `<div class="barrier-strip" aria-label="Questions needed to bridge the adoption gap">${barriers.map(([id,name,question]) => `<button id="barrier-${id}" type="button" class="barrier-button" data-barrier="${id}" aria-pressed="${state.barrier===id}" ${tip(question)}><span class="barrier-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg></span><strong>${escapeHTML(name)}</strong><small>Evidence still needed</small></button>`).join("")}</div>${state.barrier ? `<div class="barrier-explanation"><strong>${escapeHTML(barriers.find(b=>b[0]===state.barrier)[2])}</strong><p>${escapeHTML(segment(state.selected).scores[state.barrier].note)} ${citations(segment(state.selected).evidenceRefs)}</p></div>` : ""}`;
}
function finishRadarAnimation() {
  if (radarAnimationFrame!==null) cancelAnimationFrame(radarAnimationFrame);
  radarAnimationFrame=null;
  const settle=radarSettle;
  radarSettle=null;
  if (settle) settle();
}
function radarValues(s,criteria) {
  return criteria.map(c=>validScore(s.scores[c.id].s)?s.scores[c.id].s*state.weights[c.id]/5:null);
}
function renderRadar(rows,criteria) {
  if (radarAnimationFrame!==null) cancelAnimationFrame(radarAnimationFrame);
  radarAnimationFrame=null;
  radarSettle=null;
  const section=$("comparison-radar"),svg=$("radar-chart");
  const same=rows[0].s.id===rows[1].s.id;
  section.hidden=false;svg.hidden=same;$("radar-caption").hidden=same;
  if (same) {
    svg.replaceChildren();$("radar-axes").replaceChildren();$("radar-legend").replaceChildren();
    radarVisual=[];radarTotalVisual=[];return;
  }
  const targets=rows.map(r=>radarValues(r.s,criteria));
  const totals=rows.map(r=>r.score),fromTotals=totals.map((value,i)=>value===null?null:radarTotalVisual[i]??value);
  const signature=criteria.map(c=>c.id).join(",");
  const previous=signature===radarCriteria?radarVisual:[];
  radarCriteria=signature;
  const from=targets.map((values,i)=>values.map((value,j)=>value===null?null:previous[i]?.[j]??0));
  const point=(i,value)=> {
    const angle=i*Math.PI*2/criteria.length-Math.PI/2,radius=value*24;
    return [180+Math.cos(angle)*radius,160+Math.sin(angle)*radius];
  };
  const points=values=>values.map((v,i)=>point(i,v).join(",")).join(" ");
  const seriesStatus=(r,i)=>r.excluded?"Screened out":targets[i].includes(null)?"Incomplete scores":"";
  $("radar-legend").innerHTML=rows.map((r,i)=>`<span class="radar-series-${i}" aria-label="${escapeHTML(shortName(r.s.id))}"><i aria-hidden="true"></i>${i?"Right":"Left"}${seriesStatus(r,i)?` <small>(${seriesStatus(r,i)})</small>`:""}</span>`).join("");
  const description=rows.map((r,i)=>`${shortName(r.s.id)}${seriesStatus(r,i)?", "+seriesStatus(r,i):""}: ${criteria.map((c,j)=>`${c.label} ${targets[i][j]===null?"unassessed":targets[i][j].toFixed(2)}`).join(", ")}`).join(". ");
  svg.innerHTML=`<desc id="radar-description">${escapeHTML(description)}. Values are score times weight divided by five, not weighted averages.</desc>
    ${[1,2,3,4,5].map(level=>`<polygon class="radar-ring" points="${points(criteria.map(()=>level))}"/>`).join("")}
    ${criteria.map((c,i)=>{const end=point(i,5),label=point(i,6);return `<line class="radar-spoke" x1="180" y1="160" x2="${end[0]}" y2="${end[1]}"/><text class="radar-axis-number" x="${label[0]}" y="${label[1]}" dy=".35em" text-anchor="middle">${i+1}</text>`;}).join("")}
    ${targets.map((values,i)=>`<g class="radar-series-${i}">${values.includes(null)?"":'<polygon class="radar-shape"/>'}${values.map((value,j)=>value===null?"":`<circle class="radar-dot" data-axis="${j}" r="${i?4.5:6}"><title>${escapeHTML(shortName(rows[i].s.id)+", "+criteria[j].label+": "+value.toFixed(2))}</title></circle>`).join("")}</g>`).join("")}`;
  $("radar-axes").innerHTML=criteria.map((c,j)=>`<li><span class="radar-axis-name"><b>${j+1}</b><span>${escapeHTML(c.label)}<small>Weight ${state.weights[c.id]} / 5</small></span></span><span class="radar-axis-values">${targets.map((values,i)=>`<span class="radar-series-${i}" data-radar-value="${i}-${j}" aria-label="${escapeHTML(shortName(rows[i].s.id))}">${values[j]===null?"?":values[j].toFixed(2)}</span>`).join("")}</span></li>`).join("");
  const shapes=[...svg.querySelectorAll("g")].map(g=>({polygon:g.querySelector("polygon"),dots:[...g.querySelectorAll("circle")]}));
  const valueLabels=targets.map((values,i)=>values.map((_,j)=>$("radar-axes").querySelector(`[data-radar-value="${i}-${j}"]`)));
  const totalLabels=rows.map((_,i)=>document.querySelector(`[data-comparison-total="${i}"]`));
  const draw=(values,currentTotals)=>{
    radarVisual=values;
    radarTotalVisual=currentTotals;
    currentTotals.forEach((value,i)=>{totalLabels[i].textContent=value===null?"Unassessed":value.toFixed(2);});
    shapes.forEach((shape,i)=>{
      if (shape.polygon) shape.polygon.setAttribute("points",points(values[i]));
      shape.dots.forEach(dot=>{
        const j=Number(dot.dataset.axis),[x,y]=point(j,values[i][j]);
        dot.setAttribute("cx",x);dot.setAttribute("cy",y);
      });
      values[i].forEach((value,j)=>{valueLabels[i][j].textContent=value===null?"?":value.toFixed(2);});
    });
  };
  const changed=targets.some((values,i)=>values.some((value,j)=>value!==from[i][j]))||totals.some((value,i)=>value!==fromTotals[i]);
  if (!changed||stageMotionPreference.matches||state.page!=="compare"||document.hidden) {draw(targets,totals);return;}
  draw(from,fromTotals);
  radarSettle=()=>draw(targets,totals);
  const started=performance.now();
  const tick=now=>{
    const progress=Math.min((now-started)/420,1),eased=1-Math.pow(1-progress,3);
    draw(targets.map((values,i)=>values.map((value,j)=>value===null?null:from[i][j]+(value-from[i][j])*eased)),totals.map((value,i)=>value===null?null:fromTotals[i]+(value-fromTotals[i])*eased));
    if (progress<1) radarAnimationFrame=requestAnimationFrame(tick);
    else {radarAnimationFrame=null;radarSettle=null;}
  };
  radarAnimationFrame=requestAnimationFrame(tick);
}
function renderCompare() {
  const a=segment(state.selected),b=segment(state.compareB);
  const rows=[a,b].map(assess),comparable=a.id!==b.id&&rows.every(r=>!r.excluded&&!r.unknown.length&&r.score!==null);
  const tied=comparable&&Math.abs(rows[0].score-rows[1].score)<1e-9;
  const leader=comparable&&!tied?(rows[0].score>rows[1].score?a.id:b.id):null;
  const totalLabel=r=>r.excluded?"Screened out":r.score===null||r.unknown.length?"Unassessed":tied?"Tied total":leader===r.s.id?"Higher total":leader?"Lower total":"No comparable total";
  const criteria=state.allCriteria?STRATEGY.criteria:STRATEGY.criteria.filter(c=>c.showstopper);
  const scoreButton=(s,other,c)=>{
    const sc=s.scores[c.id],peer=other.scores[c.id].s,known=validScore(sc.s)&&validScore(peer),value=validScore(sc.s)?sc.s:"?";
    const failed=c.showstopper&&validScore(sc.s)&&sc.s<=STRATEGY.showstopperFloor;
    const higher=known&&sc.s>peer,label=failed?"Gate failed":!known?"Not comparable":sc.s===peer?"Tied":higher?"Higher":"Lower";
    return `<button id="score-${s.id}-${c.id}" type="button" class="score-button${value==="?"?" unknown":failed?" fail":higher?" is-higher":""}" data-score="${s.id}" data-criterion="${c.id}" ${tip(`${s.name}: ${sc.note} Score is a judgment, not a measured probability.`)} aria-label="${escapeHTML(shortName(s.id)+", "+c.label+": "+(value==="?"?"unknown":value+" of 5")+". "+label+". Inspect reasoning.")}"><span class="score-value">${value}<small>${value==="?"?"":" / 5"}</small></span><span class="score-comparison">${label}</span></button>`;
  };
  $("comparison-criteria").innerHTML=a.id===b.id?'<p class="notice">Choose two different candidates. A candidate cannot be its own alternative.</p>':`<table class="comparison-score-table"><caption class="sr-only">Criterion judgments out of 5: ${escapeHTML(shortName(a.id))} on the left and ${escapeHTML(shortName(b.id))} on the right</caption><colgroup><col class="score-column"><col><col class="score-column"></colgroup><thead><tr><th scope="col" class="radar-series-0">Left</th><th scope="col">Criterion</th><th scope="col" class="radar-series-1">Right</th></tr></thead><tbody>${criteria.map((c,j)=>{
    const label={reason:"Reason to buy",partners:"Partners & allies",next:"Next customer"}[c.id]||c.label;
    return `<tr class="comparison-criterion"><td>${scoreButton(a,b,c)}</td><th scope="row"><button id="criterion-${c.id}" type="button" class="text-button" data-help="${c.id}" ${tip(c.help)} aria-label="${escapeHTML(c.label)}"><span class="criterion-number" aria-hidden="true">${j+1}</span> ${escapeHTML(label)}${state.allCriteria&&c.showstopper?'<span class="gate-badge">gate</span>':""}</button></th><td>${scoreButton(b,a,c)}</td></tr>`;
  }).join("")}</tbody></table>`;
  const cards=rows.map((r,i)=>{const s=r.s,id=i?"compare-b":"compare-a";return `<article class="comparison-card comparison-${i?"right":"left"}${leader===s.id?" is-leading":""}"><p class="comparison-side"><i aria-hidden="true"></i>${i?"Right / dashed amber":"Left / solid blue"}</p><h2 class="comparison-title"><label class="sr-only" for="${id}">${i?"Alternative":"Explore"} candidate</label><span class="comparison-title-text" aria-hidden="true">${escapeHTML(shortName(s.id))}</span><select id="${id}"></select><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></h2><div class="comparison-total"><span class="mini-label" title="All eight criteria, using your current weights">Weighted total</span><strong><span data-comparison-total="${i}">${r.score===null?"Unassessed":r.score.toFixed(2)}</span>${r.score===null?"":'<small> / 5</small>'}</strong><span class="comparison-result${leader===s.id?" is-leading":""}">${totalLabel(r)}</span></div><div class="comparison-context"><h3>Research context</h3><p class="job">${escapeHTML(presentation(s.id).job)}</p><p class="mini-label">Does today</p><p class="compact-copy">${escapeHTML(s.alternative)}</p>${enabled("compact-matrix") ? `<button type="button" class="text-button" data-position="${s.id}" ${tip("Inspect the proposed position and whether competitors can credibly claim it.")}>Proposed positioning &amp; competitive challenge</button>` : `<p class="mini-label">Switching question</p><p>${escapeHTML(s.scores.reason.note)}</p>`}<p class="caption">Sources ${citations(s.evidenceRefs)} · Draft judgment</p></div></article>`;});
  $("compare-left").innerHTML=cards[0];$("compare-right").innerHTML=cards[1];
  fillSelect("compare-a",a.id);fillSelect("compare-b",b.id);
  [...$("compare-a").options].forEach(option=>{option.disabled=option.value===b.id;});
  [...$("compare-b").options].forEach(option=>{option.disabled=option.value===a.id;});
  $("compare-options").innerHTML=enabled("compact-matrix")?`<div class="segmented"><button type="button" data-criteria="gates" aria-pressed="${!state.allCriteria}">Four gates</button><button type="button" data-criteria="all" aria-pressed="${state.allCriteria}">All eight</button></div>`:"";
  renderRadar(rows,criteria);
}
function renderWeights() {
  $("weight-controls").innerHTML=STRATEGY.criteria.map(c=>`<label class="weight-row" ${tip(c.help)}><span>${escapeHTML(c.label)}</span><output id="weight-value-${c.id}">${state.weights[c.id]}</output><input id="weight-${c.id}" type="range" min="0" max="5" step="1" value="${state.weights[c.id]}" data-weight="${c.id}" aria-label="Weight for ${escapeHTML(c.label)}" ${tip(c.help)}></label>`).join("");
  $("preset-buttons").innerHTML=enabled("preference-presets")?'<div class="path-controls"><button type="button" data-preset="baseline">Baseline</button><button type="button" data-preset="buyer">Buyer first</button><button type="button" data-preset="workflow">Workflow first</button></div>':"";
  $("gate-toggle").checked=state.gates;renderRanking();
}
function renderRanking() {
  $("ranking").innerHTML=ranking().map(r=>`<div class="rank-row"><span>${escapeHTML(shortName(r.s.id))}${r.excluded?" / screened":r.unknown.length?" / unassessed":""}</span><strong>${r.score===null?"?":r.score.toFixed(2)}</strong><span class="rank-track"><i style="width:${r.score===null?0:r.score*20}%"></i></span></div>`).join("");
  $("ranking-status").textContent=rankingMessage();
}
function planFor(id) { return state.plans[id] ||= new Set(); }
function renderProduct() {
  const s=segment(state.selected);
  if (!enabled("trial-builder")) {
    $("whole-product").innerHTML=`<div class="gap-list"><h2>Minimum workflow hypotheses</h2>${s.gaps.map(g=>`<div class="gap-item">${escapeHTML(g.item)}<span>${g.status==="has"?"ONT offering to verify":g.status==="partner"?"Owner to establish":"Unresolved"}</span></div>`).join("")}<p class="caption">Availability is not a verified integrated offer. ${citations(s.evidenceRefs)}</p></div>`;return;
  }
  const plan=planFor(s.id),selectedPart=PARTS.find(p=>p.id===state.selectedPart);
  $("whole-product").innerHTML=`<div class="plan-progress"><span><strong>${plan.size} / ${PARTS.length}</strong> components included in your trial plan</span><progress max="${PARTS.length}" value="${plan.size}" aria-label="Components included in the proposed trial plan"></progress><span class="caption">Not readiness or chasm-crossing confidence</span></div><div class="component-grid">${PARTS.map((p,i)=>`<article class="component ${plan.has(p.id)?"included":""}"><button id="component-${p.id}" type="button" class="component-select" data-part="${p.id}" ${tip(p.note)} aria-pressed="${state.selectedPart===p.id}"><span class="mini-label">0${i+1}</span><strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(p.owner)}</small></button><label><input id="include-${p.id}" type="checkbox" data-include="${p.id}" ${plan.has(p.id)?"checked":""}> Include in the trial plan</label></article>`).join("")}</div><div class="component-detail"><strong>${escapeHTML(selectedPart.name)}</strong><p>${escapeHTML(selectedPart.note)} ${citations(selectedPart.refs)}</p><span class="caption">Owners are proposals. Confirm them for ${escapeHTML(shortName(s.id))}; no named partner or accepted workflow is assumed.</span></div>`;
}
function renderLayers() {
  if (!enabled("levitt-layers")) return;
  const own=segment(state.selected).levitt, text=i=>own?.[i]?.text||LAYERS[i][1], refs=i=>own?.[i]?.refs||[];
  $("levitt-view").innerHTML=`<div class="product-subsection"><div><p class="eyebrow">Levitt's product layers</p><div class="layer-tabs">${LAYERS.map(([name],i)=>`<button id="layer-${i}" type="button" data-layer="${i}" aria-pressed="${state.layer===i}">${name}</button>`).join("")}</div></div><div class="layer-detail"><h2>${LAYERS[state.layer][0]} product: ${escapeHTML(shortName(state.selected))}</h2><p>${escapeHTML(text(state.layer))}</p><p class="caption">${own?"Team judgment from cited evidence. ":"Generic description; no segment-specific layer yet. "}${citations(refs(state.layer))}</p></div></div>`;
}
function renderBuyer() {
  if (!enabled("buyer-stepper")) return;
  const s=segment(state.selected),steps=[
    ["Trigger",s.roles.user,"Ask about the last costly delay, incomplete result or workaround—not general enthusiasm."],
    ["Evaluate",s.roles.technical,"Establish acceptance criteria, compute/reporting fit, vetoes and a relevant peer reference."],
    ["Approve",s.roles.economic,"Identify the actual budget holder and approval episode. This proposed role is not verified."],
    ["Operate","Workflow owner: not established","Who handles repeat work, training and support once the service is routine?"]
  ];
  const step=steps[state.buyer];
  $("buyer-path").innerHTML=`<div class="buyer-path"><p class="eyebrow">Buyer path / proposed roles</p><div class="path-controls">${steps.map(([name],i)=>`<button id="buyer-${i}" type="button" data-buyer="${i}" aria-pressed="${state.buyer===i}">${i+1}. ${name}</button>`).join("")}</div><p class="buyer-detail"><strong>${escapeHTML(step[1])}.</strong> ${escapeHTML(step[2])}</p></div>`;
}
function sourceRecords() {
  const order=STRATEGY.sources.filter(s=>/^R\d+$/.test(s.id)).sort((a,b)=>Number(b.id.slice(1))-Number(a.id.slice(1))).map(s=>s.id).concat(["I1"]);
  return order.map(source).filter(Boolean).filter(s=>(!state.sourceQuery||[s.label,s.limitation,s.type,s.verification].join(" ").toLowerCase().includes(state.sourceQuery.toLowerCase()))&&(!state.sourceType||s.type===state.sourceType)&&(!state.sourceSegment||s.segments?.includes(state.sourceSegment)));
}
function renderSources() {
  const records=sourceRecords(),limit=enabled("evidence-pagination")?4:4;
  const pageCount=Math.ceil(records.length/limit);
  if (state.sourcePage>=pageCount) state.sourcePage=Math.max(0,pageCount-1);
  const offset=state.sourcePage*limit,visible=records.slice(offset,offset+limit);
  $("source-cards").innerHTML=visible.length?visible.map(s=>`<article class="source-card"><span class="source-type">${escapeHTML(s.type)}</span><h2><button id="source-card-${s.id}" type="button" class="source-open" data-source="${s.id}" ${tip(s.limitation)}>[${escapeHTML(sourceNumber(s.id))}] ${escapeHTML(s.label)}</button></h2><p>${escapeHTML(s.limitation)}</p><p class="caption">${escapeHTML(s.date)} · ${escapeHTML(s.verification)}</p></article>`).join(""):'<p class="notice">No matching sources. Clear the search or filters.</p>';
  $("source-count").textContent=records.length?`Showing ${offset+1}-${Math.min(offset+limit,records.length)} of ${records.length} records. Source repetition is not independent confirmation.`:"No matching source records.";
  $("source-pagination").innerHTML=enabled("evidence-pagination")?`<button type="button" class="button small secondary" id="source-prev" data-source-page="-1" ${state.sourcePage===0?"disabled":""}>Previous sources</button><span class="caption">${pageCount?state.sourcePage+1:0} / ${pageCount}</span><button type="button" class="button small secondary" id="source-next" data-source-page="1" ${state.sourcePage>=pageCount-1?"disabled":""}>Next sources</button>`:'<button type="button" class="text-button" data-source-page="1">More source records</button>';
}
function renderMarket() {
  const m=STRATEGY.marketSignals;
  if(!m){$("market-body").innerHTML='<p class="notice">No market scan data in this version.</p>';return;}
  $("market-date").textContent=`Daily scan of ${m.scanDate}. Snippet-only sources are marked in the Evidence page. Vendor prices are list claims, not quotes.`;
  $("market-headline").textContent=m.headline;
  const take=m.takeaways.map(t=>`<article class="signal-card"><span class="lens-tag">${escapeHTML(t.lens)}</span><p>${escapeHTML(t.text)}</p><p class="caption">${citations(t.refs)}</p></article>`).join("");
  const c=m.channel,pos={ont:[300,40],mailin:[90,170],core:[510,170],labs:[300,300]};
  const label=id=>c.nodes.find(n=>n.id===id);
  const edges=c.edges.filter(e=>e.kind!=="conflict").map(e=>{const[a,b]=[pos[e.from],pos[e.to]];const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    const cls=e.kind==="conflict"?"edge-conflict":e.kind==="sell"?"edge-sell":"edge-supply";
    return `<line class="${cls}" x1="${a[0]}" y1="${a[1]+22}" x2="${b[0]}" y2="${b[1]-22}" marker-end="url(#arrow-${e.kind})"/><text class="edge-label ${cls}-text" x="${mx}" y="${e.kind==="conflict"?my-8:my}" text-anchor="middle">${escapeHTML(e.label)}</text>`;}).join("");
  const conflict=c.edges.find(e=>e.kind==="conflict");
  const conflictLine=conflict?`<line class="edge-conflict" x1="${pos.mailin[0]+80}" y1="${pos.mailin[1]}" x2="${pos.core[0]-80}" y2="${pos.core[1]}" marker-end="url(#arrow-conflict)" marker-start="url(#arrow-conflict-start)"/><text class="edge-label edge-conflict-text" x="300" y="${pos.core[1]-10}" text-anchor="middle">${escapeHTML(conflict.label)}</text>`:"";
  const nodes=c.nodes.map(n=>{const[x,y]=pos[n.id];return `<g class="channel-node node-${n.id}"><rect x="${x-80}" y="${y-22}" width="160" height="44" rx="10"/><text x="${x}" y="${y-3}" text-anchor="middle" class="node-label">${escapeHTML(n.label)}</text><text x="${x}" y="${y+13}" text-anchor="middle" class="node-sub">${escapeHTML(n.sub)}</text></g>`;}).join("");
  const markers=["supply","sell","conflict"].map(k=>`<marker id="arrow-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="arrowhead-${k}"/></marker>`).join("")+`<marker id="arrow-conflict-start" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M10,0 L0,5 L10,10 z" class="arrowhead-conflict"/></marker>`;
  const svg=`<svg class="channel-svg" viewBox="0 0 600 340" role="img" aria-label="Channel map: ONT supplies both mail-in services and cores, which compete to sell results to research labs"><defs>${markers}</defs>${edges}${conflictLine}${nodes}</svg>`;
  const prices=`<div class="table-wrap"><table class="signal-table"><caption>Whole-plasmid result: price to beat</caption><thead><tr><th scope="col">Provider</th><th scope="col">Price</th><th scope="col">Turnaround</th><th scope="col">Platform</th><th scope="col">Checked</th><th scope="col">Source</th></tr></thead><tbody>${m.prices.map(r=>`<tr><th scope="row">${escapeHTML(r.provider)}</th><td>${escapeHTML(r.price)}</td><td>${escapeHTML(r.turnaround)}</td><td>${escapeHTML(r.platform)}</td><td>${escapeHTML(r.checked)}</td><td>${citations(r.refs)}</td></tr>`).join("")}</tbody></table></div>`;
  const kinds={adopt:"Runs ONT in-house",exit:"Left Sanger",shared:"ONT beside PacBio",dropbox:"Hosts mail-in drop box",vega:"Chose PacBio Vega",pacbio:"Chose PacBio"};
  const timeline=`<ol class="core-timeline">${m.timeline.map(r=>`<li class="tl-${escapeHTML(r.kind)}"><span class="tl-when">${escapeHTML(r.when)}</span><span class="tl-kind">${escapeHTML(kinds[r.kind]||r.kind)}</span><strong>${escapeHTML(r.who)}</strong><span>${escapeHTML(r.event)} ${citations(r.refs)}</span></li>`).join("")}</ol>`;
  const comps=`<div class="competitor-grid">${m.competitors.map(r=>`<article class="signal-card"><h3>${escapeHTML(r.name)}</h3><p>${escapeHTML(r.move)}</p><p class="caption">Caveat: ${escapeHTML(r.caveat)} ${citations(r.refs)}</p></article>`).join("")}</div>`;
  $("market-body").innerHTML=`<div class="signal-grid">${take}</div>
  <article class="visual-card channel-card"><p class="eyebrow">The channel conflict</p><h2>${escapeHTML(c.question)}</h2>${svg}<p>${escapeHTML(c.note)}</p></article>
  ${providersSection()}
  <div class="market-two">${prices.replace('<div class="table-wrap">','<div class="table-wrap market-panel">')}<div class="market-panel"><p class="eyebrow">Core facility moves</p>${timeline}</div></div>
  ${m.parity?`<div class="table-wrap market-panel parity-panel"><table class="signal-table"><caption>${escapeHTML(m.parity.title)}</caption><thead><tr><th scope="col">Published spec</th>${m.parity.columns.map(c=>`<th scope="col">${escapeHTML(c)}</th>`).join("")}</tr></thead><tbody>${m.parity.rows.map(r=>`<tr><th scope="row">${escapeHTML(r.label)}</th>${r.cells.map(c=>`<td>${c?escapeHTML(c):'<span class="muted">not stated</span>'}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="caption">${escapeHTML(m.parity.note)} ${citations(m.parity.refs)}</p></div>`:""}
  <p class="eyebrow" style="margin-top:26px">Competitor and channel moves</p>${comps}`;
}
function providersSection() {
  const P=STRATEGY.serviceProviders; if(!P) return "";
  const stats=`<div class="provider-stats">${P.directory.map(x=>`<div class="provider-stat"><strong>${escapeHTML(x.figure)}</strong><span>${escapeHTML(x.label)} ${citations(x.refs)}</span></div>`).join("")}</div>`;
  const roles=`<div class="signal-grid provider-roles">${P.roles.map(r=>`<article class="signal-card"><span class="lens-tag">${escapeHTML(r.lens)}</span><h3>${escapeHTML(r.role)}</h3><p>${escapeHTML(r.text)}</p><p class="caption">${citations(r.refs)}</p></article>`).join("")}</div>`;
  const table=`<div class="table-wrap market-panel"><table class="signal-table"><caption>Selected providers selling nanopore-based services</caption><thead><tr><th scope="col">Provider</th><th scope="col">Where</th><th scope="col">Nanopore services</th><th scope="col">Price / turnaround</th><th scope="col">Other platforms</th><th scope="col">In ONT directory</th><th scope="col">Source</th></tr></thead><tbody>${P.providers.map(r=>`<tr><th scope="row">${escapeHTML(r.name)}</th><td>${escapeHTML(r.where)}</td><td>${escapeHTML(r.services)}</td><td>${escapeHTML(r.price)}</td><td>${escapeHTML(r.others)}</td><td>${escapeHTML(r.listed)}</td><td>${citations(r.refs)}</td></tr>`).join("")}</tbody></table></div>`;
  const list=(title,items,cls)=>`<div class="market-panel ${cls}"><p class="eyebrow">${title}</p><ul class="provider-list">${items.map(x=>`<li>${escapeHTML(x.text)} ${citations(x.refs)}</li>`).join("")}</ul></div>`;
  return `<article class="visual-card provider-card" id="service-providers"><p class="eyebrow">${escapeHTML(P.title)}</p><h2>${escapeHTML(P.headline)}</h2>${stats}${roles}${table}<div class="market-two">${list("Risks to the provider channel",P.risks,"")}${list("Proposed outreach (team proposal, not a finding)",P.outreach,"provider-outreach")}</div><p class="caption">${escapeHTML(P.note)}</p></article>`;
}
function renderLearning() {
  const L=STRATEGY.learning; if(!L){$("learning-body").innerHTML='<p class="notice">No learning summary in this version.</p>';return;}
  $("heading-learning").textContent=L.title; $("learning-thesis").textContent=L.thesis;
  const names={beachhead:"Beachhead",compare:"Compare",market:"Market signals",product:"Whole product",evidence:"Evidence",action:"First move"};
  const concepts=`<p class="eyebrow">${L.concepts.length} ideas from Moore (and Levitt), and what each changed in our call</p><div class="concept-list">${L.concepts.map((c,i)=>`<details class="concept-card" id="concept-${escapeHTML(c.id)}"><summary><span class="concept-num">${i+1}</span><span class="concept-title">${escapeHTML(c.concept)}</span></summary><dl><dt>${c.id==="intangible"?"Levitt's idea":"Moore's idea"}, in our words</dt><dd>${escapeHTML(c.moore)}</dd><dt>At ONT</dt><dd>${escapeHTML(c.ont)}</dd><dt>What it changed in our strategy</dt><dd>${escapeHTML(c.changed)}</dd></dl><p class="caption">${citations(c.refs)} <button type="button" class="text-button" data-go="${escapeHTML(c.go)}">See it on ${escapeHTML(names[c.go]||c.go)}</button></p></details>`).join("")}</div>`;
  const thinking=`<p class="eyebrow" style="margin-top:26px">How our thinking changed</p><ol class="thinking-list">${L.thinking.map(x=>`<li><span class="tl-when">${escapeHTML(x.when)}</span><div><p><s class="before">${escapeHTML(x.before)}</s></p><p class="after">${escapeHTML(x.after)}</p><p class="caption">Why: ${escapeHTML(x.why)} ${citations(x.refs)}</p></div></li>`).join("")}</ol>`;
  const S=L.scenario, P=L.positioning;
  const scenario=`<div class="market-two learning-two"><article class="visual-card"><p class="eyebrow">${escapeHTML(S.label)}</p><dl class="scenario"><dt>Who</dt><dd>${escapeHTML(S.who)}</dd><dt>Today</dt><dd>${escapeHTML(S.before)}</dd><dt>The pain</dt><dd>${escapeHTML(S.pain)}</dd><dt>With the whole product</dt><dd>${escapeHTML(S.after)}</dd></dl><p class="caption">${citations(S.refs)}</p></article><article class="visual-card"><p class="eyebrow">${escapeHTML(P.label)}</p><p class="positioning-text">${escapeHTML(P.text)}</p><p class="caption">${citations(P.refs)}</p></article></div>`;
  const avoided=`<p class="eyebrow" style="margin-top:26px">Misreadings of Moore we avoided</p><ul class="provider-list">${L.avoided.map(x=>`<li>${escapeHTML(x.text)} ${citations(x.refs)}</li>`).join("")}</ul>`;
  const strains=L.strains?`<p class="eyebrow" style="margin-top:26px">Where Moore's model strains for ONT</p><p>${escapeHTML(L.strains.intro)}</p><div class="strain-list">${L.strains.items.map(x=>`<article class="strain-card"><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p><p class="strain-response"><strong>What we did:</strong> ${escapeHTML(x.response)}</p><p class="caption">${citations(x.refs)}</p></article>`).join("")}</div>`:"";
  $("learning-body").innerHTML=concepts+thinking+scenario+strains+avoided;
}
function renderAction() {
  const stages=[
    ["Find a real episode","Ask a relevant core decision-maker about the last retained, changed or outsourced sequencing workflow. Who approved it, what caused the search, and what alternatives were rejected? Ask which expert-led long-read or methylation jobs recur, what users now mail out, whether the core hosts a drop box, who does the basecalling compute, and whether ONT's provider programme would matter."],
    ["Test the economics","Establish recurring accepted-result volume and total labor, compute, consumable, reporting and support costs. Compare equivalent outputs, not instrument prices."],
    ["Trace implementation","Which compute, model-version guidance, training and peer-core references would make an expert-led service workable? Who owns the missing pieces?"],
    ["Refine the strategy artifact","With permission, record/transcribe and anonymize the conversation. Use it in the AI-assisted research process, revisit the same decision question and preserve the actual before/after reasoning in the strategy and supporting evidence."]
  ];
  const [title,text]=stages[state.action];
  $("first-action").innerHTML=enabled("action-stepper")?`<div class="action-stepper">${stages.map(([name],i)=>`<button id="action-${i}" type="button" data-action-step="${i}" aria-pressed="${state.action===i}">${i+1}. ${escapeHTML(name)}</button>`).join("")}</div><div class="action-card action-layout"><div><p class="eyebrow">Proposed next move / Alex &amp; Jayson</p><h2>${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p><p class="caption">Saved hypothesis: US cores in ONT's provider programme for expert-led work; these are research actions, not completed findings. ${citations(["R3","R2","R6"])}</p></div><div class="action-outcomes"><div class="outcome"><strong>Proceed if</strong>Recurring expert-led jobs, a reachable approver and interest in ONT's provider programme make a focused pilot worth testing.</div><div class="outcome"><strong>Stop or redirect if</strong>Users happily mail out the difficult jobs too, demand is sporadic, approval is out of reach, or cores are choosing PacBio.</div></div></div>`:
    `<article class="action-card"><p class="eyebrow">Proposed first action</p><h2>Interview a relevant core decision-maker.</h2><p>${escapeHTML(STRATEGY.firstMove)}</p><p class="caption">At least one real permission-based conversation is required; three to five is optional, not a completed sample. ${citations(["R3","R2"])}</p></article>`;
}
function renderChallenges() {
  if (!enabled("challenge-the-call")) return;
  const challenges=[
    ["outsourcing","Outsourcing already works","A ready-made result may beat in-house ownership.","If equivalent outsourced results meet timing, cost and interpretation needs, test whether local control creates enough additional value. If not, stop defending instrument ownership."],
    ["authority","The approver is unclear","Interest is not a buying decision.","Find a recent actual approval or rejection episode. Withhold a firm beachhead choice if no reachable economic buyer can be established."],
    ["channel","ONT should back mail-in instead","Its partners already won the routine plasmid job.","Every mail-in order is still ONT consumable revenue, and some cores already host mail-in drop boxes. If core directors cannot name jobs mail-in cannot serve (consultation, bundled long-read or methylation work, internal billing), backing cores would only move revenue between ONT channels. Then the next pin is a partner programme, not a core programme."],
    ["integration","Integration erases the benefit","The missing workflow may be the real product.","Determine the minimum reporting, compute, training and support package and its owner. Do not rank the device as if that complete workflow were already available."]
  ];
  $("challenge-cards").innerHTML=`<p class="eyebrow" style="margin-top:22px">What would overturn the call?</p><div class="challenge-grid">${challenges.map(([id,title,sub])=>`<button id="challenge-${id}" type="button" class="challenge-button" data-challenge="${id}" aria-pressed="${state.challenge===id}"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(sub)}</small></button>`).join("")}</div>${state.challenge?`<div class="challenge-answer"><strong>Thought experiment—not new evidence.</strong><p>${escapeHTML(challenges.find(c=>c[0]===state.challenge)[3])}</p></div>`:""}`;
}
function printBrief() {
  const chosen=segment(state.selected),baseline=segment(STRATEGY.recommendation.segmentId);
  $("print-content").innerHTML=`<h1>ONT research-use beachhead / V071 final artifact</h1><p>Alex Kim and Jayson R. Sumabat. Independent academic work, not ONT endorsement.</p><h2>Saved working hypothesis: ${escapeHTML(baseline.name)}</h2><p>${escapeHTML(STRATEGY.recommendation.call)}</p><p>Exploring ${escapeHTML(chosen.name)}; no evidence or saved recommendation changed.</p><h2>Candidate comparison / current preferences</h2><p>${escapeHTML(rankingMessage())}</p><table><thead><tr><th>Candidate</th><th>Job / alternative</th><th>Illustrative score</th></tr></thead><tbody>${ranking().map(r=>`<tr><td>${escapeHTML(r.s.name)}</td><td>${escapeHTML(r.s.job)}<br>${escapeHTML(r.s.alternative)}</td><td>${r.score===null?"Unassessed":r.score.toFixed(2)}${r.excluded?" / screened":""}</td></tr>`).join("")}</tbody></table><h2>Minimum whole product / proposed owners</h2>${PARTS.map(p=>`<p><strong>${escapeHTML(p.name)}:</strong> ${escapeHTML(p.owner)}. ${escapeHTML(p.note)}</p>`).join("")}${STRATEGY.applications?`<h2>Has ONT already crossed? By application</h2><table><thead><tr><th>Application</th><th>Verdict</th><th>Summary</th></tr></thead><tbody>${STRATEGY.applications.items.map(a=>`<tr><td>${escapeHTML(a.name)}</td><td>${escapeHTML(VERDICTS[a.verdict].label)}</td><td>${escapeHTML(a.summary)}</td></tr>`).join("")}</tbody></table>`:""}${STRATEGY.marketSignals?`<h2>Market signals (${escapeHTML(STRATEGY.marketSignals.scanDate)})</h2><p>${escapeHTML(STRATEGY.marketSignals.headline)}</p><ul>${STRATEGY.marketSignals.takeaways.map(x=>`<li>${escapeHTML(x.text)}</li>`).join("")}</ul><p>${escapeHTML(STRATEGY.marketSignals.channel.question)} ${escapeHTML(STRATEGY.marketSignals.channel.note)}</p>`:""}${STRATEGY.serviceProviders?`<h2>Nanopore service providers</h2><p>${escapeHTML(STRATEGY.serviceProviders.headline)}</p><ul>${STRATEGY.serviceProviders.directory.map(x=>`<li>${escapeHTML(x.figure)} ${escapeHTML(x.label)}</li>`).join("")}${STRATEGY.serviceProviders.roles.map(r=>`<li><strong>${escapeHTML(r.role)}:</strong> ${escapeHTML(r.text)}</li>`).join("")}</ul><p><strong>Proposed outreach:</strong></p><ul>${STRATEGY.serviceProviders.outreach.map(x=>`<li>${escapeHTML(x.text)}</li>`).join("")}</ul>`:""}${STRATEGY.learning?`<h2>What we learned: Moore applied to ONT</h2><p>${escapeHTML(STRATEGY.learning.thesis)}</p><table><thead><tr><th>Moore idea</th><th>At ONT</th><th>What it changed</th></tr></thead><tbody>${STRATEGY.learning.concepts.map(c=>`<tr><td>${escapeHTML(c.concept)}</td><td>${escapeHTML(c.ont)}</td><td>${escapeHTML(c.changed)}</td></tr>`).join("")}</tbody></table><h3>How our thinking changed</h3><ul>${STRATEGY.learning.thinking.map(x=>`<li>${escapeHTML(x.when)}: ${escapeHTML(x.before)} → ${escapeHTML(x.after)} (${escapeHTML(x.why)})</li>`).join("")}</ul><p><strong>Positioning (proposal):</strong> ${escapeHTML(STRATEGY.learning.positioning.text)}</p>${STRATEGY.learning.strains?`<h3>Where Moore's model strains for ONT</h3><ul>${STRATEGY.learning.strains.items.map(x=>`<li><strong>${escapeHTML(x.title)}</strong> ${escapeHTML(x.text)} What we did: ${escapeHTML(x.response)}</li>`).join("")}</ul>`:""}`:""}<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p><p>This standalone HTML is the final interactive strategy artifact, accompanied by the PDF converted from Final_Package.md. It presents saved research and interactive comparisons, not live AI chat. Interview 1 took place with consent on November 23, 2026; its source is paraphrased notes from memory, not a recording or transcript.</p><h2>Evidence and limitations</h2>${STRATEGY.sources.filter(s=>/^R\d+$/.test(s.id)).sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1))).map(s=>`<article><h3>[${sourceNumber(s.id)}] ${escapeHTML(s.label)}</h3><p>${escapeHTML(s.type)} / ${escapeHTML(s.date)}<br>${escapeHTML(s.verification)}<br>${escapeHTML(s.limitation)}<br><a href="${escapeHTML(safeURL(s.url))}">${escapeHTML(s.url)}</a></p></article>`).join("")}<h2>What the agent must challenge</h2><ul>${STRATEGY.ignored.map(s=>`<li>${escapeHTML(s)}</li>`).join("")}</ul>`;
  const intro=$("ont-intro").cloneNode(true);
  intro.querySelector("iframe")?.remove();
  intro.querySelector(".ont-video").hidden=false;
  intro.querySelector("[data-close-intro]").remove();
  intro.querySelector('[role="status"]').remove();
  [intro,...intro.querySelectorAll("[id]")].forEach(el=>el.removeAttribute("id"));
  const heading=document.createElement("h2");
  heading.append(...intro.querySelector("h1").childNodes);
  intro.querySelector("h1").replaceWith(heading);
  const products=$("ont-products").cloneNode(true);
  products.removeAttribute("id");
  products.removeAttribute("aria-labelledby");
  products.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
  $("print-content").querySelector("h1").after(intro,products);
}
function closeIntroVideo() {
  if (introVideoMessageHandler) window.removeEventListener("message",introVideoMessageHandler);
  introVideoMessageHandler=null;
  $("ont-video-player")?.remove();
  $("ont-video-poster").hidden=false;
  $("ont-video-close").hidden=true;
  $("ont-video-error").hidden=true;
}
function playIntroVideo(autoplay = false) {
  if ($("ont-video-player")) {
    if (!autoplay) return;
    closeIntroVideo();
  }
  const frame=document.createElement("iframe");
  frame.id="ont-video-player";
  frame.dataset.autoplay=String(autoplay);
  frame.title="MinION Mk1D product film — Oxford Nanopore";
  frame.src=`https://player.vimeo.com/video/1035927800?dnt=1&autoplay=1&muted=${autoplay?1:0}&playsinline=1&title=0&byline=0&portrait=0`;
  frame.allow="autoplay; fullscreen; picture-in-picture";
  frame.allowFullscreen=true;
  frame.referrerPolicy="strict-origin-when-cross-origin";
  const origin="https://player.vimeo.com";
  const request=(method,value)=>{
    if (frame.isConnected) frame.contentWindow.postMessage(value===undefined?{method}:{method,value},origin);
  };
  const showError=message=>{
    if (!frame.isConnected) return;
    $("ont-video-error").textContent=message;
    $("ont-video-error").hidden=false;
  };
  let startRequested=false;
  introVideoMessageHandler=event=>{
    if (event.origin!==origin||event.source!==frame.contentWindow) return;
    let data=event.data;
    if (typeof data==="string") {
      try {data=JSON.parse(data);}
      catch (error) {console.warn("Invalid Vimeo player message.",error);return;}
    }
    if (!data||typeof data!=="object") return;
    if (autoplay&&!startRequested&&(data.event==="ready"||data.method==="ping")) {
      startRequested=true;
      request("setMuted",true);
    }
    if (autoplay&&data.method==="setMuted"&&data.value===true) request("play");
    if (data.event==="play"||data.method==="play") $("ont-video-error").hidden=true;
    if (data.event==="error"&&["ready","setMuted","play"].includes(data.data?.method)) {
      showError(data.data.name==="NotAllowedError"
        ?"This browser blocked autoplay. Press Play in the video, or use View on ONT."
        :`The product film could not start: ${data.data.message||"use View on ONT to watch it."}`);
    }
  };
  window.addEventListener("message",introVideoMessageHandler);
  frame.onload=()=>request("ping");
  frame.onerror=()=>showError("The product film could not load. Check your connection or use View on ONT.");
  $("ont-video-poster").hidden=true;
  $("ont-video-close").hidden=false;
  $("ont-video-shell").append(frame);
  if (!autoplay) frame.focus({preventScroll:true});
}
function renderAll() {
  renderCandidates();drawChart();renderBarriers();renderCrossing();renderCompare();renderWeights();renderProduct();renderLayers();renderBuyer();renderSources();renderLearning();renderMarket();renderAction();renderChallenges();updateContext();
}
function resetExploration() {
  closeIntroVideo();
  if(fixed("reset-complete")){hideTooltip();dismissedAnchor=null;document.querySelectorAll("details").forEach(d=>d.open=false);$("preference-lab").hidden=true;$("toggle-weights").setAttribute("aria-expanded","false");if($("detail-dialog").open)$("detail-dialog").close();}
  state.selected=STRATEGY.recommendation.segmentId;
  state.compareB=STRATEGY.segments.find(s=>s.id!==state.selected).id;
  STRATEGY.criteria.forEach(c=>state.weights[c.id]=c.weight);
  Object.assign(state,{gates:true,stage:"pragmatists",map:"curve",barrier:null,layer:1,buyer:0,action:0,challenge:null,allCriteria:false,sourceQuery:"",sourceType:"",sourceSegment:"",sourcePage:0,plans:{},selectedPart:"intake",app:null});
  $("compare-a").value=state.selected;$("compare-b").value=state.compareB;$("product-segment").value=state.selected;
  $("source-search").value="";$("source-type").value="";$("source-segment").value="";
  preserveFocus(renderAll);history.replaceState(null,"",hashFor(state.page));
  status("Exploration reset: candidate, preferences, gates, filters and trial plan restored. Current page preserved.");
}
function events() {
  document.addEventListener("click",event=>{
    if (pinnedHelp && event.target instanceof Element && !event.target.closest("[data-help],#tooltip")) hideTooltip();
    const target=event.target instanceof Element?event.target.closest("button,a,.chart-node,.candidate"):null;
    if (!target) return;
    if (target.id==="toggle-weights") {
      const expanded=target.getAttribute("aria-expanded")==="true";
      target.setAttribute("aria-expanded",String(!expanded));$("preference-lab").hidden=expanded;return;
    }
    if (target.dataset.playIntro) {event.preventDefault();playIntroVideo();return;}
    if (target.dataset.closeIntro) {closeIntroVideo();$("ont-video-poster").focus({preventScroll:true});return;}
    if(fixed("skip-link")&&target.classList.contains("skip")){event.preventDefault();hideTooltip();$("main").focus({preventScroll:true});$("main").scrollIntoView({block:"start"});return;}
    if (target.dataset.page) {event.preventDefault();navigate(target.dataset.page);return;}
    if (target.dataset.go) {navigate(target.dataset.go);return;}
    if (target.dataset.segment) {selectSegment(target.dataset.segment);if(target.classList.contains("candidate"))$(`candidate-${target.dataset.segment}`).focus({preventScroll:true});return;}
    if (target.dataset.stage) {selectStage(target.dataset.stage);return;}
    if (target.dataset.map) {state.map=target.dataset.map;preserveFocus(drawChart);return;}
    if (target.dataset.app) {state.app=state.app===target.dataset.app?null:target.dataset.app;preserveFocus(()=>{drawChart();renderCrossing();});return;}
    if (target.dataset.evidenceFor) {state.sourceSegment=target.dataset.evidenceFor;state.sourcePage=0;$("source-segment").value=state.sourceSegment;renderSources();navigate("evidence");return;}
    if (target.dataset.fullCall) {openDialog("Our call: full reasoning",`<p>${escapeHTML(STRATEGY.recommendation.call)}</p><p class="caption">A hypothesis until a core purchasing episode is validated. Scores are team judgments.</p>`,target);return;}
    if (target.dataset.knocked) {const k=STRATEGY.knockedDown[Number(target.dataset.knocked)];openDialog(`${k.label}: already crossed`,`<p>Crossed ${escapeHTML(k.via)}.</p><p>${escapeHTML(k.link)}</p><p class="caption">Team judgment from the by-application view. ${citations(k.refs)}</p>`,target);return;}
    if (target.dataset.appOpen) {openApp(target.dataset.appOpen,target);return;}
    if (target.dataset.marker) {const m=STRATEGY.applications.markers.find(x=>x.id===target.dataset.marker);openDialog(m.label,`<p>${escapeHTML(m.help)}</p>`,target);return;}
    if (target.dataset.source) {showSource(target.dataset.source,target);return;}
    if (target.dataset.sourcePage) {state.sourcePage=Math.max(0,state.sourcePage+Number(target.dataset.sourcePage));preserveFocus(renderSources);return;}
    if (target.dataset.criteria) {state.allCriteria=target.dataset.criteria==="all";preserveFocus(renderCompare);return;}
    if (target.dataset.help) {
      const c=STRATEGY.criteria.find(c=>c.id===target.dataset.help);
      if (enabled("hover-help")) {if(fixed("help-switch")&&tooltipAnchor===target&&pinnedHelp){hideTooltip();return;}dismissedAnchor=null;showTooltip(target,true);}
      else openDialog(c.label,`<p>${escapeHTML(c.help)}</p>`,target);
      return;
    }
    if (target.dataset.score) {
      const s=segment(target.dataset.score),c=STRATEGY.criteria.find(c=>c.id===target.dataset.criterion),sc=s.scores[c.id];
      openDialog(`${shortName(s.id)} / ${c.label}`,`<p><strong>${validScore(sc.s)?sc.s+" / 5 judgment":"Unknown / unassessed"}.</strong> ${escapeHTML(sc.note)}</p><p class="caption"><span class="basis basis-${sc.tag}">${sc.tag==="interview"?"Informed by our interview (one person, notes from memory) and published evidence":sc.tag==="desk"?"Informed by published customer and market evidence (not our interview)":"Team judgment; no customer evidence yet"}</span>${sc.was!==undefined?` Changed from ${sc.was} in ${sc.wasIn||"V069"}.`:""} ${sc.refs&&sc.refs.length?citations(sc.refs):""}</p>${enabled("score-reasons")?`<p>${escapeHTML(c.help)}</p><p class="caption">Research context, not a measurement of this score: ${citations(s.evidenceRefs)}</p><p>Buyer roles, costs and whole-product acceptance still require evidence. Changing a weight does not supply it.</p>`:""}`,target);return;
    }
    if (target.dataset.position) {
      const s=segment(target.dataset.position),p=s.position;
      openDialog(`${shortName(s.id)} / proposed position`,`<p>For <strong>${escapeHTML(p.target)}</strong> who ${escapeHTML(p.need)}, ONT offers <strong>${escapeHTML(p.category)}</strong> that ${escapeHTML(p.benefit)}. Unlike <strong>${escapeHTML(p.alternative)}</strong>, ${escapeHTML(p.difference)}.</p><p><strong>Competitive challenge:</strong> ${escapeHTML(s.scores.compete.note)}</p><p>Ries and Trout's implication: test a credible opening in this buyer's category, not a generic claim to be better sequencing. This positioning is proposed, not an established customer association. ${citations(s.evidenceRefs)}</p>`,target);return;
    }
    if (target.dataset.preset) {
      STRATEGY.criteria.forEach(c=>{state.weights[c.id]=c.weight;});
      if (target.dataset.preset==="buyer") {state.weights.target=5;state.weights.channel=4;state.weights.next=1;}
      if (target.dataset.preset==="workflow") {state.weights.whole=5;state.weights.partners=5;state.weights.next=1;}
      preserveFocus(()=>{renderWeights();renderCandidates();renderCompare();});return;
    }
    if (target.dataset.barrier) {state.barrier=state.barrier===target.dataset.barrier?null:target.dataset.barrier;preserveFocus(renderBarriers);return;}
    if (target.dataset.part) {state.selectedPart=target.dataset.part;preserveFocus(renderProduct);return;}
    if (target.dataset.layer) {state.layer=Number(target.dataset.layer);preserveFocus(renderLayers);return;}
    if (target.dataset.buyer) {state.buyer=Number(target.dataset.buyer);preserveFocus(renderBuyer);return;}
    if (target.dataset.actionStep) {state.action=Number(target.dataset.actionStep);preserveFocus(renderAction);return;}
    if (target.dataset.challenge) {state.challenge=target.dataset.challenge;preserveFocus(renderChallenges);return;}
    if (target.dataset.edge) {
      const edge=STRATEGY.adjacencies[Number(target.dataset.edge)];
      openDialog(edge.label,`<p><strong>${escapeHTML(edge.leverage)}</strong></p><p>${escapeHTML(edge.extra)}</p><p>Proposed adjacency, not established customer demand. ${citations(edge.basis)}</p>`,target);return;
    }
    if (enabled("hover-help")&&pinnedHelp&&!target.closest("#tooltip")) hideTooltip();
  });
  document.addEventListener("input",event=>{
    const target=event.target;
    if (target.dataset.weight) {
      state.weights[target.dataset.weight]=Number(target.value);$(`weight-value-${target.dataset.weight}`).value=target.value;
      preserveFocus(()=>{renderRanking();renderCompare();renderCandidates();});
    }
    if (target.id==="source-search") {state.sourceQuery=target.value;state.sourcePage=0;renderSources();}
  });
  document.addEventListener("change",event=>{
    const target=event.target;
    if (["compare-a","product-segment"].includes(target.id)) selectSegment(target.value);
    if (target.id==="compare-b") {state.compareB=target.value;preserveFocus(renderCompare);if(fixed("comparison-link")){updateContext();history.replaceState(null,"",hashFor(state.page));}}
    if (target.id==="gate-toggle") {state.gates=target.checked;renderRanking();renderCandidates();renderCompare();}
    if (target.id==="source-type"||target.id==="source-segment") {
      state[target.id==="source-type"?"sourceType":"sourceSegment"]=target.value;state.sourcePage=0;renderSources();
    }
    if (target.dataset.include) {
      const plan=planFor(state.selected);if (target.checked)plan.add(target.dataset.include);else plan.delete(target.dataset.include);
      preserveFocus(renderProduct);status(`${plan.size} components in the trial plan; not verified readiness.`);
    }
  });
  document.addEventListener("keydown",event=>{
    const target=event.target;
    if (event.key==="Escape") {dismissedAnchor=tooltipAnchor;hideTooltip();}
    if (target instanceof Element&&target.classList.contains("chart-node")&&["Enter"," "].includes(event.key)) {event.preventDefault();target.dispatchEvent(new MouseEvent("click",{bubbles:true}));}
    if (enabled("keyboard-polish")&&target.closest?.(".page-nav")&&["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) {
      event.preventDefault();const links=[...document.querySelectorAll(".page-nav a")],index=links.indexOf(target),next=event.key==="Home"?0:event.key==="End"?links.length-1:(index+(event.key==="ArrowRight"?1:-1)+links.length)%links.length;links[next].focus();
    }
  });
  document.addEventListener("pointerover",event=>{
    const anchor=event.target instanceof Element?event.target.closest("[data-tip]"):null;
    if (anchor&&anchor!==tooltipAnchor&&anchor!==dismissedAnchor) {dismissedAnchor=null;showTooltip(anchor);}
  });
  document.addEventListener("pointerout",event=>{
    if (dismissedAnchor && event.target instanceof Element && event.target.closest("[data-tip]")===dismissedAnchor && !(event.relatedTarget instanceof Node&&dismissedAnchor.contains(event.relatedTarget))) dismissedAnchor=null;
    if (pinnedHelp||!tooltipAnchor) return;
    const related=event.relatedTarget;
    if (related instanceof Node&&(tooltipAnchor.contains(related)||$("tooltip").contains(related))) return;
    if ((fixed("help-dismissal")&&!focusHelp)||document.activeElement!==tooltipAnchor) hideTooltip();
  });
  document.addEventListener("focusin",event=>{
    if (event.target instanceof Element&&event.target.matches("[data-tip]")&&(!fixed("help-dismissal")||event.target.matches(":focus-visible"))) {dismissedAnchor=null;showTooltip(event.target,false,true);}
  });
  document.addEventListener("focusout",event=>{
    if (!pinnedHelp&&event.target===tooltipAnchor&&!tooltipAnchor.matches(":hover")) hideTooltip();
  });
  $("tooltip").addEventListener("pointerleave",()=>{if(!pinnedHelp&&document.activeElement!==tooltipAnchor)hideTooltip();});
  $("dialog-close").onclick=()=>$("detail-dialog").close();
  if(fixed("dialog-back")) {
    $("dialog-back").onclick=backDialog;
    $("detail-dialog").addEventListener("cancel",event=>{if(dialogFrames.length){event.preventDefault();backDialog();}});
  }
  $("detail-dialog").addEventListener("close",()=>{
    hideTooltip();
    if(fixed("modal-help"))document.body.append($("tooltip"));
    dialogFrames=[];if($("dialog-back"))$("dialog-back").hidden=true;
    const target=dialogOpener?.isConnected?dialogOpener:$(`heading-${state.page}`);target.focus({preventScroll:true});dialogOpener=null;
  });
  $("page-previous").onclick=()=>navigate(PAGES[PAGES.indexOf(state.page)-1]);
  $("page-next").onclick=()=>navigate(PAGES[PAGES.indexOf(state.page)+1]);
  $("reset-weights").onclick=()=>{STRATEGY.criteria.forEach(c=>state.weights[c.id]=c.weight);state.gates=true;preserveFocus(()=>{renderWeights();renderCompare();renderCandidates();});status("Baseline weights and gate convention restored.");};
  $("reset-exploration").onclick=resetExploration;
  $("print-brief").onclick=()=>{printBrief();window.print();};
  window.addEventListener("beforeprint",printBrief);
  window.addEventListener("afterprint",()=>{$("print-content").replaceChildren();});
  window.addEventListener("resize",positionTooltip);
  new ResizeObserver(drawPinConnections).observe($("pin-roadmap"));
  stageMotionPreference.addEventListener("change",()=>{
    if (stageMotionPreference.matches) finishRadarAnimation();
    if (stageMotionPreference.matches&&stageAnimationFrame!==null) preserveFocus(drawChart);
    if (stageMotionPreference.matches&&$("ont-video-player")?.dataset.autoplay==="true") closeIntroVideo();
  });
  document.addEventListener("scroll",positionTooltip,true);
  const restoreRoute=()=>{const route=routeFromHash();if(route.page===state.page&&route.selected===state.selected&&(!fixed("comparison-link")||route.compareB===state.compareB))return;restoreSelection(route);navigate(route.page,false,true);};
  window.addEventListener("popstate",restoreRoute);window.addEventListener("hashchange",restoreRoute);
}
function boot() {
  const errors=validateData(STRATEGY);
  if (errors.length) {$("app-error").textContent="Strategy unavailable: "+errors.join(" ");$("app-error").hidden=false;document.querySelectorAll(".page,.pagination").forEach(e=>e.hidden=true);return;}
  STRATEGY.criteria.forEach(c=>state.weights[c.id]=c.weight);
  if (enabled("compact-masthead")) document.body.classList.add("compact");
  if (enabled("mobile-comparison")) document.body.classList.add("mobile-comparison");
  if (enabled("final-polish")) document.body.classList.add("polished");
  if (enabled("keyboard-polish")) document.body.classList.add("touch-polish");
  if (fixed("sticky-nav")) document.body.classList.add("fixed-nav");
  fillSelect("product-segment",state.selected);fillSelect("source-segment","",true);
  const types=[...new Set(STRATEGY.sources.filter(s=>s.id.startsWith("R")||s.id==="I1").map(s=>s.type))];
  $("source-type").innerHTML='<option value="">All types</option>'+types.map(type=>`<option>${escapeHTML(type)}</option>`).join("");
  $("source-type-label").hidden=!enabled("evidence-filters");$("source-segment-label").hidden=!enabled("evidence-filters");
  $("ignored").innerHTML=STRATEGY.ignored.map(line=>`<li>${escapeHTML(line)}</li>`).join("");
  $("print-brief").hidden=!enabled("print-brief");
  renderAll();events();
  const route=routeFromHash();restoreSelection(route);navigate(route.page,false,false);
}
window.addEventListener("error",event=>{
  if(!event.message)return;
  $("app-error").textContent="This strategy could not be rendered: "+event.message;$("app-error").hidden=false;
});
const APP={state,scoreOf,assess,ranking,rankingMessage,validateData,selectSegment,navigate,resetExploration,renderAll,printBrief};
boot();
