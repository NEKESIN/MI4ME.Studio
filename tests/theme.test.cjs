const test = require("node:test");
const assert = require("node:assert/strict");
const theme = require("../src/theme.js");
const prefs = require("../src/preferences.js");

test("theme accepts only the five specified accents and independent appearance modes", () => {
  assert.deepEqual(theme.accents, ["#238965", "#6F6184", "#F1A386", "#FFD793", "#7DD1F3"]);
  assert.equal(theme.accent("#6f6184"), "#6F6184");
  assert.equal(theme.accent("bad"), "#238965");
  assert.equal(theme.appearance("bad"), "light");
  assert.equal(theme.resolved("system", true), "dark");
  assert.equal(theme.resolved("system", false), "light");
  assert.equal(theme.resolved("dark", false), "dark");
  assert.equal(theme.resolved("light", true), "light");
  for (const color of theme.accents) for (const mode of theme.appearances) {
    const p = prefs.defaults(); p.accentColor = color; p.appearanceMode = mode;
    const restored = prefs.merge(prefs.snapshot(p));
    assert.equal(restored.accentColor, color); assert.equal(restored.appearanceMode, mode);
  }
  assert.equal(prefs.merge({}).accentColor, "#238965");
  assert.equal(prefs.merge({}).appearanceMode, "light");
});

test("theme applies only interface tokens and uses contrasting foregrounds", () => {
  const values = {}, root = { dataset: {}, style: { setProperty(k, v) { values[k] = v; } } };
  theme.apply(root, "#FFD793", "system", true);
  assert.deepEqual(root.dataset, { accent: "#FFD793", appearance: "dark" });
  assert.equal(values["--accent"], "#FFD793");
  assert.equal(values["--accent-on"], "#18221e");
  theme.apply(root, "#6F6184", "light", true);
  assert.equal(root.dataset.appearance, "light");
  assert.equal(values["--accent-on"], "#ffffff");
});
