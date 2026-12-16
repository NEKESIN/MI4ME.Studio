const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");
const measure = (text, font, size) => ({ width: text.length * size / 2, ascent: size * .75, descent: size * .25 });
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("watermark defaults are subtle and invalid saved values are normalized", () => {
  const defaults = core.normalizeWatermark();
  assert.equal(defaults.enabled, false); assert.equal(defaults.textSize, 2); assert.equal(defaults.logoSize, 5);
  assert.equal(defaults.opacity, 50); assert.equal(defaults.margin, 2); assert.equal(defaults.position, 8);
  assert.equal(defaults.color, "#ffffff"); assert.equal(defaults.fontWeight, "400");
  assert.equal(core.watermarkLayout(defaults, 1920, 1080, measure), null);
  const invalid = core.normalizeWatermark({ color: "url(bad)", opacity: 150, margin: -4, fontFamily: "unsafe", logo: { dataUrl: "https://example.com/a.png", width: 1, height: 1 } });
  assert.equal(invalid.color, "#ffffff"); assert.equal(invalid.opacity, 100); assert.equal(invalid.margin, 0);
  assert.equal(invalid.fontFamily, "Arial"); assert.equal(invalid.logo, null);
});

test("nine anchors and relative sizing work across output dimensions", () => {
  for (let position = 0; position < 9; position++) {
    const settings = core.normalizeWatermark({ enabled: true, text: "MI4ME", position });
    const a = core.watermarkLayout(settings, 1920, 1080, measure);
    const b = core.watermarkLayout(settings, 3840, 2160, measure);
    near(a.fontSize, 21.6); near(b.fontSize, a.fontSize * 2);
    near(b.x, a.x * 2); near(b.y, a.y * 2);
    if (position % 3 === 0) near(a.x, 21.6);
    if (position % 3 === 2) near(a.x + a.width, 1920 - 21.6);
    if (Math.floor(position / 3) === 0) near(a.y, 21.6);
    if (Math.floor(position / 3) === 2) near(a.y + a.height, 1080 - 21.6);
  }
});

test("large logos retain their aspect ratio and fit inside margins", () => {
  const settings = core.normalizeWatermark({ enabled: true, type: "image", logoSize: 100, margin: 20,
    logo: { dataUrl: "data:image/png;base64,AA==", width: 20, height: 200 } });
  const layout = core.watermarkLayout(settings, 300, 100, measure);
  near(layout.width / layout.height, .1);
  assert.ok(layout.x >= 20 && layout.y >= 20);
  assert.ok(layout.x + layout.width <= 280 && layout.y + layout.height <= 80);
});

test("watermark targets follow actual frame ancestry and change after reparenting", () => {
  const objects = [
    { id: "outer", type: "frame" }, { id: "inner", type: "frame", parentId: "outer" },
    { id: "group", type: "group", parentId: "inner" }, { id: "image", type: "image", parentId: "group" },
    { id: "other", type: "image" }
  ];
  const targets = () => objects.filter((item) => core.workspaceWatermarkTarget(objects, item)).map((item) => item.id);
  assert.deepEqual(targets(), ["outer", "other"]);
  core.setParent(objects[4], "outer", objects); assert.deepEqual(targets(), ["outer"]);
  core.setParent(objects[3], null, objects); assert.deepEqual(targets(), ["outer", "image"]);
});
