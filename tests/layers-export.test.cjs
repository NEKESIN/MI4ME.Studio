const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");
const auto = "auto";
function scene() {
  return core.normalizeScene([
    { id: auto, type: "auto-frame" },
    { id: "a", type: "frame", parentId: auto, x: 100, y: 80, width: 300, height: 200, rotation: 25, clipContent: false },
    { id: "b", type: "frame", x: 500, y: 200, width: 250, height: 170, rotation: -15 },
    { id: "image", type: "image", parentId: "a", x: -20, y: 30, width: 160, height: 90, rotation: 12, imageId: "asset" },
    { id: "shape", type: "rect", x: 20, y: 10, width: 30, height: 20 },
    { id: "nested", type: "frame", parentId: "a", x: 10, y: 10, width: 60, height: 40 },
    { id: "hidden", type: "image", parentId: "b", visible: false }
  ]);
}
function matrixNear(a, b) {
  a.forEach((value, i) => assert.ok(Math.abs(value - b[i]) < 1e-8, value + " != " + b[i]));
}
test("legacy frames always clip and moving between rotated frames preserves world geometry", () => {
  const objects = scene();
  const image = objects.find((item) => item.id === "image");
  assert.equal(objects.find((item) => item.id === "a").clipContent, true);
  const before = core.worldMatrix(objects, image.id);
  assert.equal(core.moveLayers(objects, [image.id], "b", "inside", auto), true);
  assert.equal(core.parentId(image), "b");
  assert.equal(image.imageId, "asset");
  assert.equal(image.width, 160);
  assert.equal(image.height, 90);
  matrixNear(core.worldMatrix(objects, image.id), before);
  assert.equal(core.moveLayers(objects, [image.id], null, "root", auto), true);
  assert.equal(core.parentId(image), null);
  matrixNear(core.worldMatrix(objects, image.id), before);
  assert.equal(core.ancestors(objects, image.id).some((item) => item.id === auto), false);
});
test("layer movement rejects cycles, locked targets and moving the persistent Auto layer", () => {
  const objects = scene();
  assert.equal(core.canMoveLayers(objects, ["a"], "nested", "inside", auto), false);
  assert.equal(core.canMoveLayers(objects, ["a"], "a", "above", auto), false);
  assert.equal(core.canMoveLayers(objects, [auto], "b", "inside", auto), false);
  objects.find((item) => item.id === "b").locked = true;
  assert.equal(core.canMoveLayers(objects, ["image"], "b", "inside", auto), false);
  assert.equal(core.stackLayers(objects, [auto], "back", auto), false);
});
test("stacking preserves relative order within each parent and does not reparent", () => {
  const objects = core.normalizeScene([
    { id: auto, type: "auto-frame" }, { id: "f", type: "frame", parentId: auto },
    ...["a", "b", "c", "d"].map((id) => ({ id, type: "image", parentId: "f" })),
    { id: "root", type: "rect" }
  ]);
  assert.equal(core.stackLayers(objects, ["a", "c", "root"], "front", auto), true);
  assert.deepEqual(core.frontToBack(objects, "f").map((item) => item.id), ["c", "a", "d", "b"]);
  assert.equal(core.stackLayers(objects, ["a", "c"], "back", auto), true);
  assert.deepEqual(core.frontToBack(objects, "f").map((item) => item.id), ["d", "b", "c", "a"]);
  assert.equal(core.parentId(objects.find((item) => item.id === "a")), "f");
});
test("export modes respect visibility, frame compositions and explicit image selections", () => {
  const objects = scene();
  const ids = (mode, selected) => core.exportTargets(objects, selected, mode, auto).map((item) => item.id);
  assert.deepEqual(ids("selection", ["image"]), ["image"]);
  assert.deepEqual(ids("selection", [auto]), []);
  assert.deepEqual(ids("selection", ["a", "image"]), ["a", "image"]);
  assert.deepEqual(ids("layers", [auto]), ["a"]);
  const all = ids("all", []);
  assert.deepEqual(all, ["a"]);
  assert.ok(!all.includes("image") && !all.includes("hidden"));
  objects.find((item) => item.id === "a").visible = false;
  assert.deepEqual(ids("selection", ["image"]), []);
  assert.ok(!ids("all", []).includes("nested"));
});

test("preview and export scopes exclude empty or hidden frames and group Auto compositions", () => {
  const objects = core.normalizeScene([
    { id: auto, type: "auto-frame" },
    { id: "frame", type: "frame", parentId: auto },
    { id: "photo", type: "image", parentId: "frame" },
    { id: "nested", type: "frame", parentId: "frame" },
    { id: "nested-photo", type: "image", parentId: "nested" },
    { id: "standalone", type: "image", parentId: auto },
    { id: "empty", type: "frame", parentId: auto },
    { id: "shape", type: "rect", parentId: "empty" },
    { id: "hidden", type: "frame", visible: false },
    { id: "hidden-photo", type: "image", parentId: "hidden" },
    { id: "manual", type: "frame" },
    { id: "manual-photo", type: "image", parentId: "manual" }
  ]);
  const ids = (items) => items.map((item) => item.id).sort();
  assert.deepEqual(ids(core.previewTargets(objects, [auto], auto)), ["frame", "standalone"]);
  assert.deepEqual(ids(core.previewTargets(objects, ["photo", "manual", "empty"], auto)), ["manual", "photo"]);
  assert.deepEqual(ids(core.exportTargets(objects, ["frame"], "layers", auto)), ["frame"]);
  assert.deepEqual(ids(core.exportTargets(objects, [], "all", auto)), ["frame", "manual", "nested", "standalone"]);
  assert.deepEqual(ids(core.exportTargets(objects, ["photo"], "selection", auto)), ["photo"]);
  assert.deepEqual(ids(core.exportTargets(objects, ["empty", "hidden"], "selection", auto)), []);
});

test("frames with images completely outside their rotated clipping bounds are excluded", () => {
  const objects = core.normalizeScene([
    { id: auto, type: "auto-frame" },
    { id: "frame", type: "frame", parentId: auto, x: 100, y: 100, width: 100, height: 80, rotation: 35 },
    { id: "photo", type: "image", parentId: "frame", x: 130, y: 10, width: 20, height: 20 }
  ]);
  assert.deepEqual(core.exportTargets(objects, [], "all", auto), []);
  assert.deepEqual(core.exportTargets(objects, ["photo"], "selection", auto).map((item) => item.id), ["photo"]);
  objects.find((item) => item.id === "photo").x = 90;
  assert.deepEqual(core.exportTargets(objects, [], "all", auto).map((item) => item.id), ["frame"]);
});
