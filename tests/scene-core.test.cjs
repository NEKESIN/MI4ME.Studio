const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/scene-core.js");

test("migrates legacy frame parenting and supplies safe object defaults", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame", x: 10, y: 20, width: 300, height: 200 },
    { id: "image", type: "image", parentFrameId: "frame", width: 100, height: 80 }
  ]);
  assert.equal(core.parentId(scene[1]), "frame");
  assert.equal(scene[1].parentFrameId, "frame");
  assert.equal(scene[1].visible, true);
  assert.equal(scene[1].locked, false);
  assert.equal(scene[0].clipContent, true);
});

test("detaches invalid and cyclic parents instead of trapping the scene", () => {
  const scene = core.normalizeScene([
    { id: "one", type: "group", parentId: "two" },
    { id: "two", type: "group", parentId: "one" },
    { id: "orphan", type: "image", parentId: "missing" }
  ]);
  assert.equal(scene[2].parentId, null);
  assert.ok(scene.every((item) => core.ancestors(scene, item.id).length < scene.length));
});

test("composes nested frame transforms and calculates rotated world bounds", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame", x: 100, y: 50, width: 300, height: 200, rotation: 90 },
    { id: "image", type: "image", x: 10, y: 20, width: 40, height: 30, parentId: "frame" }
  ]);
  const center = core.transformPoint(core.worldMatrix(scene, "image"), { x: 20, y: 15 });
  assert.deepEqual(center, { x: 315, y: 30 });
  const bounds = core.worldBounds(scene, scene[1]);
  assert.equal(bounds.right - bounds.left, 30);
  assert.equal(bounds.bottom - bounds.top, 40);
});

test("selection roots exclude a selected child when its parent is selected", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame" },
    { id: "image", type: "image", parentId: "frame" },
    { id: "other", type: "rect" }
  ]);
  assert.deepEqual(core.selectionRoots(scene, ["frame", "image", "other"]).map((item) => item.id), ["frame", "other"]);
});

test("group and ungroup preserve sibling document positions", () => {
  const scene = core.normalizeScene([
    { id: "a", type: "rect", x: 20, y: 30, width: 40, height: 20 },
    { id: "b", type: "image", x: 100, y: 80, width: 50, height: 50 }
  ]);
  const before = scene.map(({ id, x, y }) => ({ id, x, y }));
  const group = core.groupSelection(scene, ["a", "b"], "group");
  assert.ok(group);
  assert.equal(core.parentId(scene.find((item) => item.id === "a")), "group");
  core.ungroup(scene, "group");
  assert.deepEqual(scene.map(({ id, x, y }) => ({ id, x, y })), before);
});

test("ungroup keeps rotated children at the same world-space transform", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame", x: 80, y: 40, width: 500, height: 350, rotation: 17 },
    { id: "a", type: "rect", parentId: "frame", x: 20, y: 30, width: 40, height: 20, rotation: 8 },
    { id: "b", type: "image", parentId: "frame", x: 120, y: 90, width: 50, height: 50, rotation: -4 }
  ]);
  const group = core.groupSelection(scene, ["a", "b"], "group");
  group.rotation = 23;
  const centers = new Map(["a", "b"].map((id) => {
    const item = scene.find((entry) => entry.id === id);
    return [id, core.transformPoint(core.worldMatrix(scene, id), { x: item.width / 2, y: item.height / 2 })];
  }));
  core.ungroup(scene, "group");
  for (const id of ["a", "b"]) {
    const item = scene.find((entry) => entry.id === id);
    const center = core.transformPoint(core.worldMatrix(scene, id), { x: item.width / 2, y: item.height / 2 });
    assert.ok(Math.abs(center.x - centers.get(id).x) < 1e-8);
    assert.ok(Math.abs(center.y - centers.get(id).y) < 1e-8);
  }
});

test("visibility and locking propagate through ancestors", () => {
  const scene = core.normalizeScene([
    { id: "frame", type: "frame", locked: true },
    { id: "group", type: "group", parentId: "frame" },
    { id: "image", type: "image", parentId: "group" }
  ]);
  assert.equal(core.canInteract(scene, "image"), false);
  scene[0].locked = false;
  scene[1].visible = false;
  assert.equal(core.canInteract(scene, "image"), false);
  scene[1].visible = true;
  assert.equal(core.canInteract(scene, "image"), true);
});

test("AUTO FRAME resizing updates linked frames and preserves independent frame sizes", () => {
  const scene = core.normalizeScene([
    { id: "auto", type: "auto-frame", width: 1, height: 1 },
    { id: "linked", type: "frame", parentId: "auto", sizeMode: "linked", width: 1920, height: 1080 },
    { id: "linked-image", type: "image", parentId: "linked", imageId: "asset", x: -640, y: 0, width: 1920, height: 1080, autoFit: false, focalPoint: { x: 0.4, y: 0.5 } },
    { id: "independent", type: "frame", parentId: "auto", sizeMode: "independent", width: 1000, height: 1000 }
  ]);
  const images = [{ id: "asset", width: 1920, height: 1080, settings: {} }];

  const changed = core.resizeLinkedFrames(scene, images, "auto", 1080, 1080);

  assert.deepEqual(changed.map((frame) => frame.id), ["linked"]);
  assert.deepEqual({ width: scene[1].width, height: scene[1].height }, { width: 1080, height: 1080 });
  assert.deepEqual({ width: scene[2].width, height: scene[2].height, x: scene[2].x, y: scene[2].y }, { width: 1920, height: 1080, x: -228, y: 0 });
  assert.deepEqual(images[0].settings, { width: 1080, height: 1080 });
  assert.deepEqual({ width: scene[3].width, height: scene[3].height }, { width: 1000, height: 1000 });
});

test("a frame can only link to AUTO FRAME when it belongs to its hierarchy", () => {
  const scene = core.normalizeScene([
    { id: "auto", type: "auto-frame", width: 1, height: 1 },
    { id: "auto-child", type: "frame", parentId: "auto", width: 1200, height: 800 },
    { id: "workspace-frame", type: "frame", width: 500, height: 500 }
  ]);
  assert.equal(core.setFrameLink(scene, [], "auto-child", "auto", true, 1920, 1080, "cover"), true);
  assert.equal(scene[1].sizeMode, "linked");
  assert.deepEqual({ width: scene[1].width, height: scene[1].height }, { width: 1920, height: 1080 });
  assert.equal(core.setFrameLink(scene, [], "workspace-frame", "auto", true, 1920, 1080, "cover"), false);
  assert.equal(scene[2].sizeMode, undefined);
});

test("locked frames and images retain their geometry during Auto Frame updates", () => {
  const scene = core.normalizeScene([
    { id: "auto", type: "auto-frame" },
    { id: "locked-frame", type: "frame", parentId: "auto", sizeMode: "linked", width: 800, height: 600, locked: true },
    { id: "nested", type: "image", parentId: "locked-frame", imageId: "a", width: 800, height: 600 },
    { id: "open-frame", type: "frame", parentId: "auto", sizeMode: "linked", width: 800, height: 600 },
    { id: "locked-image", type: "image", parentId: "open-frame", imageId: "b", width: 800, height: 600, locked: true }
  ]);
  const images = [{ id: "a", width: 800, height: 600, settings: {} }, { id: "b", width: 800, height: 600, settings: {} }];
  assert.equal(core.isLocked(scene, "nested"), true);
  assert.equal(core.setFrameLink(scene, images, "locked-frame", "auto", false, 1000, 700), false);
  assert.deepEqual(core.resizeLinkedFrames(scene, images, "auto", 1000, 700).map((item) => item.id), ["open-frame"]);
  assert.equal(scene[1].width, 800);
  assert.equal(scene[4].width, 800);
  assert.deepEqual(images.map((image) => image.settings), [{}, {}]);
});
