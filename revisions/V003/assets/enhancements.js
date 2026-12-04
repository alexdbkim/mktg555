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

