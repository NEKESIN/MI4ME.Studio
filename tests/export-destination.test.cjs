const test = require("node:test");
const assert = require("node:assert/strict");
const destination = require("../src/export-destination.js");
const preferences = require("../src/preferences.js");

function database() {
  const values = new Map();
  return { values, open() {
    const request = { result: { close() {}, transaction() {
      const tx = { objectStore() { return {
        put(value, key) { values.set(key, value); return {}; },
        get(key) { return { result: values.get(key) }; },
        delete(key) { values.delete(key); return {}; }
      }; } };
      queueMicrotask(() => tx.oncomplete());
      return tx;
    } } };
    queueMicrotask(() => request.onsuccess());
    return request;
  } };
}
function directory(name = "Exports") {
  const files = new Map();
  return { name, files, permission: "granted",
    async queryPermission() { return this.permission; },
    async requestPermission() { return this.permission; },
    async getFileHandle(name, options) {
      if (!options?.create && !files.has(name)) throw Object.assign(Error("missing"), { name: "NotFoundError" });
      if (!files.has(name)) files.set(name, null);
      return { async createWritable() { return {
        async write(blob) { files.set(name, blob); }, async close() {}, async abort() {}
      }; } };
    }
  };
}

test("folder handles restore by opaque ID, never by a supplied path or name", async () => {
  const db = database(), folder = directory();
  const manager = destination.create({ database: db, pick: async () => folder, id: () => "abc" });
  assert.equal((await manager.select()).status, "granted");
  const saved = manager.preference;
  assert.deepEqual(saved, { kind: "directory", id: "dir-abc", name: "Exports" });
  const prefs = preferences.defaults(); prefs.exportDestination = saved;
  assert.deepEqual(preferences.snapshot(prefs).exportDestination, saved);
  manager.reset(); assert.equal(manager.preference, null);
  await manager.restore(saved);
  assert.equal(manager.handle, folder);
  await manager.restore({ kind: "directory", id: "dir-missing", name: "Exports" });
  assert.equal(manager.handle, null); assert.equal(manager.preference, null);
  assert.equal(destination.normalize({ kind: "directory", id: "../../path", name: "x" }), null);
});

test("cancel, denial and unsupported picker preserve the current destination", async () => {
  const folder = directory(); let picker = async () => folder;
  const manager = destination.create({ database: database(), pick: () => picker(), id: () => "abc" });
  await manager.select(); const saved = manager.preference;
  picker = async () => { throw Object.assign(Error(), { name: "AbortError" }); };
  assert.equal((await manager.select()).status, "cancelled");
  picker = async () => ({ ...directory("Other"), permission: "denied" });
  assert.equal((await manager.select()).status, "denied");
  assert.equal(manager.preference, saved);
  assert.equal((await destination.create({ id: () => "x" }).select()).status, "unsupported");
});

test("restored permissions are checked and can be requested again", async () => {
  const db = database(), folder = directory();
  const manager = destination.create({ database: db, pick: async () => folder, id: () => "abc" });
  await manager.select(); const saved = manager.preference;
  folder.permission = "prompt"; await manager.restore(saved);
  assert.equal(manager.permission, "prompt");
  await assert.rejects(manager.write(folder, new Blob(["x"]), "x.png"));
  folder.requestPermission = async () => { folder.permission = "granted"; return "granted"; };
  assert.equal(await manager.authorize(), true);
  folder.permission = "denied";
  await assert.rejects(manager.write(folder, new Blob(["x"]), "x.png"));
});

test("writes preserve existing files and abort failed streams", async () => {
  const folder = directory(), manager = destination.create({ id: () => "x" });
  const first = new Blob(["first"]), second = new Blob(["second"]);
  assert.equal(await manager.write(folder, first, "image.png"), "image.png");
  assert.equal(await manager.write(folder, second, "image.png"), "image (1).png");
  assert.equal(await folder.files.get("image.png").text(), "first");
  let aborted = false;
  const failing = { async getFileHandle(_, options) {
    if (!options) throw Object.assign(Error(), { name: "NotFoundError" });
    return { async createWritable() { return {
      async write() { throw Error("disk full"); }, async abort() { aborted = true; }
    }; } };
  } };
  await assert.rejects(manager.write(failing, first, "x.png"), /disk full/);
  assert.equal(aborted, true);
});
