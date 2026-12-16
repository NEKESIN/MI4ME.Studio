const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");

test("rotation input accepts signed decimal angles and rejects invalid values", () => {
  for (const [input, expected] of [["45", 45], ["-45.25", -45.25], ["+90", 90], [".5", .5], ["0", 0], ["720", 720]]) {
    assert.equal(core.parseRotationAngle(input), expected);
  }
  for (const input of ["", "-", "abc", "1.2.3", "Infinity", "1e999"]) assert.equal(core.parseRotationAngle(input), null);
  assert.equal(core.rotationDelta(170, -170), 20);
  assert.equal(core.rotationDelta(-170, 170), -20);
});

function near(a, b) {
  assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);
}

test("rotated image resizing keeps the opposite edge anchored", () => {
  const origin = { x: 40, y: 60, width: 200, height: 100, rotation: 37 };
  for (const edge of ["w", "e", "n", "s"]) {
    const item = { ...origin };
    const bounds = core.resizeImageBounds(200, 100, edge, 30, 20);
    core.applyImageBounds(item, origin, bounds);
    const before = edge === "w" ? { x: 200, y: 50 } : edge === "e" ? { x: 0, y: 50 } :
      edge === "n" ? { x: 100, y: 100 } : { x: 100, y: 0 };
    const after = edge === "w" ? { x: item.width, y: item.height / 2 } : edge === "e" ? { x: 0, y: item.height / 2 } :
      edge === "n" ? { x: item.width / 2, y: item.height } : { x: item.width / 2, y: 0 };
    const a = core.transformPoint(core.localMatrix(origin), before);
    const b = core.transformPoint(core.localMatrix(item), after);
    near(a.x, b.x); near(a.y, b.y);
  }
});

test("crop bounds respect flipped source coordinates and prevent inversion", () => {
  const crop = { x: 0.2, y: 0.1, width: 0.5, height: 0.6 };
  const limits = core.imageCropLimits(crop, 100, 60, true, true);
  const expanded = core.resizeImageBounds(100, 60, "nw", -1000, -1000, null, limits);
  const source = core.cropImageBounds(crop, 100, 60, expanded, true, true);
  near(source.x + source.width, 1);
  near(source.y + source.height, 1);
  const shrunk = core.resizeImageBounds(100, 60, "se", -1000, -1000);
  assert.ok(shrunk.width > 0 && shrunk.height > 0);
  assert.equal(shrunk.x, 0); assert.equal(shrunk.y, 0);
});
