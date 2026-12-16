(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MI4MEExportDestination = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function normalize(value) {
    if (!value || value.kind !== "directory" || typeof value.id !== "string" ||
      !/^dir-[a-z0-9-]{1,100}$/i.test(value.id) || typeof value.name !== "string" || !value.name.trim()) return null;
    return { kind: "directory", id: value.id, name: value.name.slice(0, 255) };
  }

  function handleStore(database, mode, key, handle) {
    if (!database) return Promise.reject(new Error("브라우저 저장소를 사용할 수 없어요."));
    return new Promise(function (resolve, reject) {
      const request = database.open("mi4me-export-destinations", 1);
      request.onupgradeneeded = function () { request.result.createObjectStore("handles"); };
      request.onerror = request.onblocked = function () { reject(request.error || new Error("폴더 설정을 저장할 수 없어요.")); };
      request.onsuccess = function () {
        const db = request.result;
        try {
          const tx = db.transaction("handles", mode === "load" ? "readonly" : "readwrite");
          const store = tx.objectStore("handles");
          const operation = mode === "save" ? store.put(handle, key) : mode === "delete" ? store.delete(key) : store.get(key);
          tx.oncomplete = function () { db.close(); resolve(mode === "load" ? operation.result || null : true); };
          tx.onerror = tx.onabort = function () { db.close(); reject(tx.error || new Error("폴더 설정을 저장할 수 없어요.")); };
        } catch (error) { db.close(); reject(error); }
      };
    });
  }

  function create(env) {
    let preference = null, handle = null, permission = "local", generation = 0;
    const notify = function () { if (env.changed) env.changed(); };
    const store = function (mode, key, value) { return handleStore(env.database, mode, key, value); };
    const query = async function (directory) {
      if (!directory || typeof directory.getFileHandle !== "function") return "denied";
      if (typeof directory.queryPermission !== "function") return "granted";
      try { return await directory.queryPermission({ mode: "readwrite" }); } catch (_) { return "prompt"; }
    };
    async function restore(value) {
      const token = ++generation, descriptor = normalize(value);
      preference = descriptor; handle = null; permission = descriptor ? "loading" : "local"; notify();
      if (!descriptor) return;
      let saved = null;
      try { saved = await store("load", descriptor.id); } catch (_) {}
      const status = await query(saved);
      if (token !== generation) return;
      if (!saved || status === "denied") {
        preference = null; handle = null; permission = "local";
      } else {
        preference = normalize({ kind: "directory", id: descriptor.id, name: saved.name }) || descriptor;
        handle = saved; permission = status;
      }
      notify();
    }
    async function select() {
      if (!env.pick) return { status: "unsupported" };
      const token = ++generation;
      try {
        // The picker and permission request run from the button's user gesture.
        const directory = await env.pick({ mode: "readwrite" });
        let status = await query(directory);
        if (status !== "granted" && typeof directory.requestPermission === "function") {
          status = await directory.requestPermission({ mode: "readwrite" });
        }
        if (token !== generation) return { status: "cancelled" };
        if (status !== "granted") return { status: "denied" };
        const descriptor = normalize({ kind: "directory", id: "dir-" + env.id(), name: directory.name });
        if (!descriptor) return { status: "denied" };
        let persistent = true;
        try { await store("save", descriptor.id, directory); } catch (_) { persistent = false; }
        if (token !== generation) return { status: "cancelled" };
        preference = descriptor; handle = directory; permission = "granted"; notify();
        // Keep previously stored handles available to settings files that reference them.
        return { status: "granted", persistent: persistent };
      } catch (error) {
        return { status: error && error.name === "AbortError" ? "cancelled" : "denied" };
      }
    }
    async function authorize() {
      const directory = handle, token = generation;
      if (!directory) return false;
      let status = permission;
      if (typeof directory.requestPermission === "function") {
        try { status = await directory.requestPermission({ mode: "readwrite" }); } catch (_) { status = "denied"; }
      } else { status = await query(directory); }
      if (token !== generation) return false;
      permission = status; notify();
      return status === "granted";
    }
    function reset() {
      ++generation;
      preference = null; handle = null; permission = "local"; notify();
    }
    function invalidate() {
      if (!handle) return;
      permission = "prompt"; notify();
    }
    async function write(directory, blob, filename) {
      if (await query(directory) !== "granted") throw new Error("폴더 접근 권한이 없어요.");
      // Avoid replacing an existing local file with the same name.
      let name = filename, suffix = 1;
      const dot = filename.lastIndexOf(".");
      const base = dot > 0 ? filename.slice(0, dot) : filename, ext = dot > 0 ? filename.slice(dot) : "";
      while (true) {
        try { await directory.getFileHandle(name); name = base + " (" + suffix++ + ")" + ext; }
        catch (error) { if (error.name === "NotFoundError") break; throw error; }
      }
      const file = await directory.getFileHandle(name, { create: true });
      const stream = await file.createWritable();
      try { await stream.write(blob); await stream.close(); }
      catch (error) { try { await stream.abort(); } catch (_) {} throw error; }
      return name;
    }
    return {
      restore: restore, select: select, authorize: authorize, reset: reset, invalidate: invalidate, write: write,
      get preference() { return preference; }, get handle() { return handle; },
      get permission() { return permission; }, get supported() { return !!env.pick; }
    };
  }
  return { normalize: normalize, create: create };
});
