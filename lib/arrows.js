// Editors type route arrows in Drupal as "->", "–>" or even "-–>" (dash(es)
// + ">"). The Drupal admin font draws those as an arrow, but the site's fonts
// don't, so they show up as a broken "–>" on the journey pages. Swap any
// dash run followed by ">" for a real arrow so every journey looks the same
// as the ones that already use "→".
export function normalizeArrows(text) {
  if (!text) return "";
  return String(text).replace(/\s*[-–—]+>\s*/g, " → ");
}
