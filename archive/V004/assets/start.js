const START_ERRORS = typeof EXT !== "undefined" && EXT.validate ? EXT.validate(STRATEGY) : [];
if (START_ERRORS.length) {
  const warning = document.createElement("p"); warning.className = "notice error"; warning.setAttribute("role","alert");
  warning.textContent = "Strategy unavailable: " + START_ERRORS.join("; "); document.getElementById("main").prepend(warning);
} else {
$("reset").addEventListener("click", () => { resetWeights(); drawSliders(); redraw(); });
$("ssRule").addEventListener("change", (e) => { ssOn = e.target.checked; redraw(); });
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawAlley);

resetWeights();
drawStatic();
drawSliders();
drawRank();
select(STRATEGY.recommendation.segmentId);

if (typeof EXT !== "undefined") { EXT.init.forEach(fn => fn()); if (EXT.finalize) EXT.finalize(); }
}
