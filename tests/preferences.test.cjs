const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const prefs = require("../src/preferences.js");
const core = require("../src/scene-core.js");

test("factory preset uses the supplied reusable settings and original logo bytes", () => {
  const p = prefs.defaults();
  assert.deepEqual(p.autoFrame, { defaultWidth: 700, defaultHeight: 525, aspectRatio: "4:3", aspectLocked: true,
    lockedRatio: 1.3333333333333333, defaultFitMode: "cover", frameSpacing: 100,
    output: { format: "image/png", quality: .9 },
    adjustments: { brightness: 0, contrast: 0, saturation: 0, temperature: 0 } });
  assert.deepEqual(p.output, { format: "image/png", quality: .9 });
  assert.equal(p.exportMode, "layers"); assert.equal(p.packaging, "individual");
  assert.equal(p.smartSelection, false);
  assert.equal(p.watermark.enabled, false); assert.equal(p.watermark.fontFamily, "serif");
  assert.equal(p.watermark.position, 8); assert.equal(p.watermark.text, "");
  assert.equal(p.watermark.logo.name, "대리석 이미지.jpg");
  assert.equal(core.watermarkLogoSource(p.watermark.logo), "./assets/default-watermark.jpg");
  const bytes = fs.readFileSync(path.join(__dirname, "../src/assets/default-watermark.jpg"));
  assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), "5e2269034db129c051d4d13bcb626cc45c79109def75c85367099f8ea01b54aa");
  p.autoFrame.adjustments.brightness = 12;
  assert.equal(prefs.defaults().autoFrame.adjustments.brightness, 0);
});

test("merging validates fields individually and ignores workspace data", () => {
  const p = prefs.merge({ autoFrame: { defaultWidth: 900, defaultHeight: -1, aspectLocked: false,
    adjustments: { brightness: 12.3, contrast: "bad" }, layoutOrigin: { x: 4 } },
    output: { format: "image/webp", quality: 8 }, exportMode: "selection", packaging: "bad",
    smartSelection: true,
    watermark: { enabled: true, fontFamily: "unsafe", position: 0, logo: { dataUrl: "https://example.com" } },
    images: [1], objects: [2], projectName: "private" });
  assert.equal(p.autoFrame.defaultWidth, 900); assert.equal(p.autoFrame.defaultHeight, 525);
  assert.equal(p.autoFrame.aspectLocked, false); assert.equal(p.autoFrame.adjustments.brightness, 12.3);
  assert.equal(p.autoFrame.adjustments.contrast, 0); assert.equal(p.autoFrame.layoutOrigin, undefined);
  assert.equal(p.output.quality, .9); assert.equal(p.output.format, "image/webp");
  assert.equal(p.exportMode, "selection"); assert.equal(p.packaging, "individual");
  assert.equal(p.smartSelection, true);
  assert.equal(p.watermark.fontFamily, "serif"); assert.equal(p.watermark.position, 0);
  assert.equal(p.watermark.logo.assetId, "factory-marble");
  assert.equal(p.images, undefined); assert.equal(p.objects, undefined); assert.equal(p.projectName, undefined);
});

test("snapshot strips image data, workspace and arbitrary nested fields", () => {
  const state = prefs.defaults();
  state.smartSelection = true;
  state.images = [{ dataUrl: "private" }]; state.autoFrame.layoutOrigin = { x: 5 };
  state.watermark.logo = { assetId: "custom-abc", name: "logo.png", width: 2, height: 3, dataUrl: "data:image/png;base64,AAAA" };
  const saved = prefs.snapshot(state);
  assert.deepEqual(saved.watermark.logo, { assetId: "custom-abc", name: "logo.png", width: 2, height: 3 });
  assert.equal(saved.autoFrame.layoutOrigin, undefined);
  assert.equal(saved.smartSelection, true);
  assert.equal(JSON.stringify(saved).includes("base64"), false);
  assert.equal(JSON.stringify(saved).includes("private"), false);
});
