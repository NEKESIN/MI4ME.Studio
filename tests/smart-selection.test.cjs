const test = require("node:test");
const assert = require("node:assert/strict");
const smart = require("../src/smart-selection.js");

function syntheticImage(width, height, paint) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const offset = (y * width + x) * 4;
    const color = paint(x, y);
    pixels[offset] = color[0]; pixels[offset + 1] = color[1]; pixels[offset + 2] = color[2]; pixels[offset + 3] = 255;
  }
  return pixels;
}

test("smart selection refines a rough lasso around a contrasting object", () => {
  const width = 96, height = 96, centerX = 48, centerY = 48, radius = 23;
  const truth = new Uint8Array(width * height);
  const pixels = syntheticImage(width, height, (x, y) => {
    const selected = (x - centerX) ** 2 + (y - centerY) ** 2 <= radius ** 2;
    if (selected) truth[y * width + x] = 1;
    return selected ? [190, 55, 35] : [225, 226, 224];
  });
  const originalPixels = pixels.slice();
  const roughMask = new Uint8Array(width * height);
  for (let y = 17; y <= 79; y++) for (let x = 17; x <= 79; x++) roughMask[y * width + x] = 255;

  const result = smart.refineSelection({ width, height, pixels, roughMask });
  assert.equal(result.accepted, true, result.reason);
  let selected = 0, intersection = 0;
  for (let index = 0; index < truth.length; index++) if (result.mask[index]) { selected++; if (truth[index]) intersection++; }
  const iou = intersection / (selected + truth.reduce((sum, value) => sum + value, 0) - intersection);
  assert.ok(iou > .72, `expected object overlap above 0.72, got ${iou.toFixed(3)}`);
  assert.ok(selected < roughMask.reduce((sum, value) => sum + (value ? 1 : 0), 0));
  assert.ok(result.boundary.length >= 3);
  assert.deepEqual(pixels, originalPixels);
});

test("smart selection processes a 512-pixel analysis tile", () => {
  const width = 512, height = 384, centerX = 256, centerY = 192, radius = 92;
  const pixels = syntheticImage(width, height, (x, y) => (x - centerX) ** 2 + (y - centerY) ** 2 <= radius ** 2 ? [40, 100, 175] : [225, 226, 224]);
  const roughMask = new Uint8Array(width * height);
  for (let y = 72; y <= 312; y++) for (let x = 136; x <= 376; x++) roughMask[y * width + x] = 255;
  const result = smart.refineSelection({ width, height, pixels, roughMask });
  assert.equal(result.accepted, true, result.reason);
  assert.ok(result.mask.some((value) => value !== 0));
});

test("smart selection rejects an image with no foreground/background contrast", () => {
  const width = 64, height = 64;
  const pixels = syntheticImage(width, height, () => [120, 120, 120]);
  const roughMask = new Uint8Array(width * height);
  for (let y = 8; y < 56; y++) for (let x = 8; x < 56; x++) roughMask[y * width + x] = 255;
  const result = smart.refineSelection({ width, height, pixels, roughMask });
  assert.equal(result.accepted, false);
});
