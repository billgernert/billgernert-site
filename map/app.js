// The public map is retired. Clear the old browser snapshot without reading it.
try { window.localStorage.removeItem("automation-lab-public-topology-v1"); } catch (_) {}
if (typeof document !== "undefined") {
  const main = document.querySelector("main");
  if (main) main.textContent = "The public platform map has been retired. Read the project at /projects/platform-map/.";
}
