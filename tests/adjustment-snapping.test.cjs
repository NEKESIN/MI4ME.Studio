const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");

test("shared and individual adjustments remain separate, bounded and non-destructive", () => {
  const shared = { brightness: 12.34, temperature: -200 };
  const individual = { brightness: -5.5, contrast: 30 };
  const before = structuredClone({ shared, individual });
  assert.deepEqual(core.adjustmentLevels(shared, individual), [
    { brightness: 12.3, contrast: 0, saturation: 0, temperature: -100 },
    { brightness: -5.5, contrast: 30, saturation: 0, temperature: 0 }
  ]);
  assert.deepEqual({ shared, individual }, before);
  assert.equal(core.adjustmentLevels({}, individual).length, 1);
  assert.equal(core.adjustmentLevels(shared, {}).length, 1);
  assert.deepEqual(core.normalizeAdjustments(), { brightness: 0, contrast: 0, saturation: 0, temperature: 0 });
});

test("snaps to edges, midpoints, centers and corners with screen-space tolerance", () => {
  const boxes = [{ left: 100, top: 200, right: 400, bottom: 400 }];
  assert.deepEqual(core.snapAxes([248], [397], boxes, 6), {
    x: { delta: 2, coordinate: 250 }, y: { delta: 3, coordinate: 400 }
  });
  assert.deepEqual(core.snapAxes([102], [302], boxes, 6), {
    x: { delta: -2, coordinate: 100 }, y: { delta: -2, coordinate: 300 }
  });
  for (const zoom of [0.1, 0.5, 1, 2, 3]) {
    const near = 5 / zoom;
    const far = 7 / zoom;
    assert.ok(core.snapAxes([100 + near], [], boxes, 6 / zoom).x);
    assert.equal(core.snapAxes([100 - far], [], boxes, 6 / zoom).x, null);
  }
});

test("nested image bounds can snap to a fixed parent without changing the scene", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame", x: 100, y: 100, width: 200, height: 100 },
    { id: "image", type: "image", parentId: "frame", x: -20, y: -10, width: 240, height: 120 }
  ]);
  const before = structuredClone(scene);
  const frame = core.worldBounds(scene, scene[0]);
  const image = core.worldBounds(scene, scene[1]);
  const snap = core.snapAxes([(image.left + image.right) / 2 + 2], [(image.top + image.bottom) / 2 - 3], [frame], 6);
  assert.equal(snap.x.coordinate, 200);
  assert.equal(snap.y.coordinate, 150);
  assert.deepEqual(scene, before);
});
