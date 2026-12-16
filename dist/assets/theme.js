(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MI4METheme = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const accents = ["#238965", "#6F6184", "#F1A386", "#FFD793", "#7DD1F3"];
  const defaultAccent = "#6F6184";
  const appearances = ["system", "dark", "light"];
  function accent(value) {
    return accents.find(function (color) { return color.toLowerCase() === String(value).toLowerCase(); }) || defaultAccent;
  }
  function appearance(value) { return appearances.includes(value) ? value : "light"; }
  function resolved(mode, systemDark) {
    return appearance(mode) === "dark" || (appearance(mode) === "system" && systemDark) ? "dark" : "light";
  }
  function apply(root, color, mode, systemDark) {
    const selected = accent(color);
    root.dataset.accent = selected;
    root.dataset.appearance = resolved(mode, systemDark);
    root.style.setProperty("--accent", selected);
    root.style.setProperty("--accent-on", selected === accents[0] || selected === accents[1] ? "#ffffff" : "#18221e");
  }
  return { accents: accents.slice(), defaultAccent: defaultAccent, appearances: appearances.slice(), accent: accent, appearance: appearance, resolved: resolved, apply: apply };
});
