(function (root, factory) {
  const api = factory(typeof module === "object" && module.exports ? require("./scene-core.js") : root.MI4MECore,
    typeof module === "object" && module.exports ? require("./export-destination.js") : root.MI4MEExportDestination,
    typeof module === "object" && module.exports ? require("./theme.js") : root.MI4METheme);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MI4MEPreferences = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (core, destination, theme) {
  "use strict";
  const storageKey = "mi4me.preferences.v1";
  function defaults() {
    return {
      autoFrame: { defaultWidth: 700, defaultHeight: 525, aspectRatio: "4:3", aspectLocked: true,
        lockedRatio: 1.3333333333333333, defaultFitMode: "cover", frameSpacing: 100,
        output: { format: "image/png", quality: 0.9 },
        adjustments: { brightness: 0, contrast: 0, saturation: 0, temperature: 0 } },
      output: { format: "image/png", quality: 0.9 }, exportMode: "layers", packaging: "individual", toolbarCollapsed: false, smartSelection: false, exportDestination: null,
      accentColor: theme.defaultAccent, appearanceMode: "light",
      watermark: core.normalizeWatermark({ enabled: false, type: "text", text: "", fontFamily: "serif",
        fontWeight: "400", color: "#ffffff", textSize: 2, logoSize: 5, opacity: 50, margin: 2,
        position: 8, logo: core.factoryWatermarkLogo })
    };
  }
  function record(value) { return value && typeof value === "object" && !Array.isArray(value) ? value : {}; }
  function number(value, fallback, min, max, integer) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) return fallback;
    return integer ? Math.round(value) : value;
  }
  function choice(value, fallback, choices) { return choices.includes(value) ? value : fallback; }
  function merge(value) {
    const v = record(value), d = defaults(), a = record(v.autoFrame), b = d.autoFrame;
    const adjustments = record(a.adjustments), w = record(v.watermark), o = record(v.output), autoOutput = record(a.output);
    b.defaultWidth = number(a.defaultWidth, b.defaultWidth, 1, 10000, true);
    b.defaultHeight = number(a.defaultHeight, b.defaultHeight, 1, 10000, true);
    b.aspectRatio = choice(a.aspectRatio, b.aspectRatio, ["16:9", "4:3", "1:1", "3:2", "사용자 설정"]);
    if (typeof a.aspectLocked === "boolean") b.aspectLocked = a.aspectLocked;
    b.lockedRatio = number(a.lockedRatio, b.lockedRatio, 0.0001, 10000, false);
    b.defaultFitMode = choice(a.defaultFitMode, b.defaultFitMode, ["cover", "contain"]);
    b.frameSpacing = number(a.frameSpacing, b.frameSpacing, 0, 2000, true);
    b.output.format = choice(autoOutput.format, b.output.format, ["image/png", "image/jpeg", "image/webp"]);
    b.output.quality = number(autoOutput.quality, b.output.quality, .1, 1, false);
    Object.keys(b.adjustments).forEach(function (key) {
      b.adjustments[key] = number(adjustments[key], b.adjustments[key], -100, 100, false);
    });
    b.adjustments = core.normalizeAdjustments(b.adjustments);
    d.output.format = choice(o.format, d.output.format, ["image/png", "image/jpeg", "image/webp"]);
    d.output.quality = number(o.quality, d.output.quality, .1, 1, false);
    d.exportMode = choice(v.exportMode, d.exportMode, ["selection", "layers", "all"]);
    d.packaging = choice(v.packaging, d.packaging, ["individual", "zip"]);
    if (typeof v.toolbarCollapsed === "boolean") d.toolbarCollapsed = v.toolbarCollapsed;
    if (typeof v.smartSelection === "boolean") d.smartSelection = v.smartSelection;
    d.exportDestination = destination.normalize(v.exportDestination);
    d.accentColor = theme.accent(v.accentColor);
    d.appearanceMode = theme.appearance(v.appearanceMode);
    const wm = Object.assign({}, d.watermark);
    Object.keys(wm).forEach(function (key) { if (Object.prototype.hasOwnProperty.call(w, key)) wm[key] = w[key]; });
    if (!["Arial", "Georgia", "Verdana", "Times New Roman", "sans-serif", "serif", "monospace"].includes(wm.fontFamily)) wm.fontFamily = d.watermark.fontFamily;
    if (wm.logo !== null && !core.watermarkLogoSource(wm.logo) && !(wm.logo && /^custom-[a-z0-9-]+$/i.test(wm.logo.assetId || ""))) wm.logo = d.watermark.logo;
    d.watermark = core.normalizeWatermark(wm);
    return d;
  }
  // Only these reusable settings cross the workspace/storage boundary.
  function snapshot(state) {
    const a = state.autoFrame, w = state.watermark;
    const logo = w.logo && (w.logo.assetId === "factory-marble" || /^custom-[a-z0-9-]+$/i.test(w.logo.assetId || ""))
      ? { assetId: w.logo.assetId, name: w.logo.name, width: w.logo.width, height: w.logo.height } : null;
    return {
      autoFrame: { defaultWidth: a.defaultWidth, defaultHeight: a.defaultHeight, aspectRatio: a.aspectRatio,
        aspectLocked: a.aspectLocked, lockedRatio: a.lockedRatio, defaultFitMode: a.defaultFitMode,
        frameSpacing: a.frameSpacing, output: { format: a.output.format, quality: a.output.quality },
        adjustments: core.normalizeAdjustments(a.adjustments) },
      output: { format: state.output.format, quality: state.output.quality }, exportMode: state.exportMode, packaging: state.packaging,
      toolbarCollapsed: state.toolbarCollapsed === true, smartSelection: state.smartSelection === true,
      exportDestination: destination.normalize(state.exportDestination),
      accentColor: theme.accent(state.accentColor), appearanceMode: theme.appearance(state.appearanceMode),
      watermark: { enabled: w.enabled, type: w.type, text: w.text, fontFamily: w.fontFamily, fontWeight: w.fontWeight,
        color: w.color, textSize: w.textSize, logoSize: w.logoSize, opacity: w.opacity, margin: w.margin,
        position: w.position, logo: logo }
    };
  }
  return { storageKey: storageKey, defaults: defaults, merge: merge, snapshot: snapshot };
});
