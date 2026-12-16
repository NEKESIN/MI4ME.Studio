const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");
const autoId = "auto";
function scene() {
  return core.normalizeScene([
    { id: autoId, type: "auto-frame", name: "AUTO LAYER" },
    { id: "layer", type: "workspace-layer", name: "Layer" },
    { id: "frame", type: "frame", parentId: "layer", x: 40, y: 20, width: 200, height: 100, rotation: 30 },
    { id: "nested", type: "frame", parentId: "frame", x: 10, y: 10, width: 80, height: 60 },
    { id: "image", type: "image", parentId: "nested", imageId: "asset", width: 50, height: 40 },
    { id: "shape", type: "rect", parentId: "frame", width: 20, height: 20, locked: true },
    { id: "standalone", type: "image", parentId: "layer", imageId: "other", x: 300, width: 50, height: 40 },
    { id: "outside", type: "rect", x: 500, width: 20, height: 20 }
  ]);
}
test("workspace layers are root-only logical containers with first available names", () => {
  const objects = scene();
  const layer = objects.find((item) => item.id === "layer");
  assert.equal(layer.width, undefined); assert.equal(layer.height, undefined);
  assert.deepEqual(core.worldMatrix(objects, "layer"), [1, 0, 0, 1, 0, 0]);
  assert.equal(core.nextWorkspaceLayerName(objects), "Layer 1");
  objects.push({ id: "l1", type: "workspace-layer", name: "layer 1" }, { id: "l3", type: "workspace-layer", name: "Layer 3" });
  assert.equal(core.nextWorkspaceLayerName(objects), "Layer 2");
  assert.equal(core.nextWorkspaceLayerName([{ type: "workspace-layer", name: "layer 1" }]), "Layer 2");
  assert.equal(core.canMoveLayers(objects, ["layer"], "frame", "inside", autoId), false);
  assert.equal(core.canMoveLayers(objects, ["layer"], "nested", "above", autoId), false);
  assert.equal(core.canMoveLayers(objects, ["outside"], "layer", "inside", autoId), true);
  assert.equal(core.canMoveLayers(objects, ["layer"], "l1", "above", autoId), true);
});
test("frame deletion includes every descendant, even locked ones, and excludes siblings", () => {
  const objects = scene();
  assert.deepEqual([...core.deletionIds(objects, ["frame", "image"], autoId)].sort(), ["frame", "image", "nested", "shape"]);
  assert.equal(core.deletionIds(objects, [autoId], autoId).size, 0);
  assert.deepEqual([...core.deletionIds(objects, ["layer"], autoId)].sort(), ["frame", "image", "layer", "nested", "shape", "standalone"]);
});
test("moving into and out of a workspace layer preserves world geometry and removes Auto membership", () => {
  const objects = scene();
  const frame = objects.find((item) => item.id === "frame");
  core.moveLayers(objects, ["frame"], autoId, "inside", autoId);
  const before = core.worldMatrix(objects, "image");
  core.moveLayers(objects, ["frame"], "layer", "inside", autoId);
  const after = core.worldMatrix(objects, "image");
  before.forEach((value, i) => assert.ok(Math.abs(value - after[i]) < 1e-8));
  assert.equal(core.parentId(frame), "layer"); assert.equal(frame.sizeMode, "independent");
  assert.equal(core.ancestors(objects, "image").some((item) => item.id === autoId), false);
  core.moveLayers(objects, ["frame"], null, "root", autoId);
  assert.equal(core.parentId(frame), null);
});
test("workspace previews and layer exports include eligible frames and standalone images once", () => {
  const objects = scene();
  const ids = (mode) => core.exportTargets(objects, ["layer"], mode, autoId).map((item) => item.id).sort();
  assert.deepEqual(ids("layers"), ["frame", "standalone"]);
  assert.deepEqual(core.previewTargets(objects, ["layer"], autoId).map((item) => item.id).sort(), ["frame", "standalone"]);
  assert.deepEqual(core.exportTargets(objects, ["layer", "frame"], "layers", autoId).map((item) => item.id).sort(), ["frame", "standalone"]);
  objects.find((item) => item.id === "layer").visible = false;
  assert.deepEqual(ids("layers"), []);
});
