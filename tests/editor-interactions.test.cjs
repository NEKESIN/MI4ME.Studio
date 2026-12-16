const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const core = require("../src/scene-core.js");
const preferences = require("../src/preferences.js");
const destination = require("../src/export-destination.js");
const theme = require("../src/theme.js");
const root = path.join(__dirname, "..");

// A small event-driven DOM substitute exercises the real editor handlers.
// Layout and canvas rasterization are deliberately outside this harness.
function editor(options = {}) {
  const elements = new Map();
  const filters = [];
  class Element {
    constructor(tag = "div", id = "") {
      this.tagName = tag.toUpperCase(); this.id = id; this.dataset = {};
      this.listeners = {}; this.attributes = {}; this.value = ""; this.innerHTML = "";
      this.style = { setProperty() {} };
      const classes = new Set();
      this.classList = {
        add: (...names) => names.forEach((n) => classes.add(n)),
        remove: (...names) => names.forEach((n) => classes.delete(n)),
        contains: (n) => classes.has(n),
        toggle: (n, on) => { const next = on === undefined ? !classes.has(n) : on; if (next) classes.add(n); else classes.delete(n); return next; },
        [Symbol.iterator]: () => classes[Symbol.iterator]()
      };
    }
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
    emit(type, props = {}) {
      const event = { target: this, button: 0, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, ...props };
      for (const fn of this.listeners[type] || []) fn(event);
      return event;
    }
    querySelectorAll(selector) { return selector === "[data-export-mode]" ? (this.exportOptions || []) : selector === "[data-preview-id]" ? (this.previewButtons || []) : selector === "[data-watermark-position]" ? (this.positionButtons || []) : []; }
    querySelector(selector) { return selector === '[aria-checked="true"]' ? (this.exportOptions || []).find((option) => option.getAttribute("aria-checked") === "true") : selector === "canvas" ? this.previewCanvas : null; }
    focus() { document.activeElement = this; }
    closest() { return null; }
    contains(node) { return node === this; }
    getBoundingClientRect() { return { left: 0, top: 0, right: 1000, bottom: 800, width: 1000, height: 800 }; }
    setAttribute(k, v) { this.attributes[k] = String(v); }
    getAttribute(k) { return this.attributes[k] ?? null; }
    appendChild(node) { if (node.clonedIds) node.clonedIds.forEach((child) => elements.set(child.id, child)); }
    before(node) { if (node.id) elements.set(node.id, node); }
    setPointerCapture() {}
    select() { this.selectedText = true; }
    blur() { this.emit("blur"); }
    click() { this.emit("click"); }
    remove() { elements.delete(this.id); }
  }
  const html = fs.readFileSync(path.join(root, "src/index.html"), "utf8");
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) elements.set(match[1], new Element("div", match[1]));
  const exportMenu = elements.get("exportModeMenu");
  elements.get("watermarkPanel").hidden = true;
  elements.get("settingsPopover").hidden = true;
  elements.get("authorizeExportFolder").hidden = true;
  elements.get("rotationEditor").hidden = true;
  elements.get("rotationReadout").hidden = true;
  elements.get("watermarkPanel").positionButtons = Array.from({ length: 9 }, (_, i) => {
    const button = new Element("button"); button.dataset.watermarkPosition = String(i); return button;
  });
  exportMenu.hidden = true;
  exportMenu.exportOptions = Array.from(html.matchAll(/data-export-mode="([^"]+)" aria-checked="([^"]+)"/g), (match) => {
    const option = new Element("button"); option.dataset.exportMode = match[1]; option.setAttribute("aria-checked", match[2]); return option;
  });
  elements.get("projectName").value = "테스트";
  elements.get("formatSelect").value = "image/png";
  elements.get("qualitySlider").value = "90";
  elements.get("aspectLock").checked = true;
  for (const key of ["brightness", "contrast", "saturation", "temperature"]) {
    const slider = elements.get(key + "Slider");
    const number = elements.get(key + "Number");
    slider.closest = () => ({
      cloneNode() {
        const label = new Element("label");
        label.clonedIds = [new Element("input", number.id), new Element("input", slider.id)];
        label.querySelectorAll = () => label.clonedIds;
        return label;
      }
    });
  }
  const document = new Element("document");
  document.documentElement = new Element("html");
  const swatches = Array.from(html.matchAll(/data-accent-color="([^"]+)"/g), (match) => {
    const button = new Element("button"); button.dataset.accentColor = match[1]; return button;
  });
  document.querySelectorAll = (selector) => selector === "[data-accent-color]" ? swatches : [];
  const workspaceGrid = new Element(), toolDock = new Element();
  document.querySelector = (selector) => selector === ".workspace-grid" ? workspaceGrid : selector === ".tool-dock" ? toolDock : null;
  if (!elements.has("emptyStateTemplate")) elements.set("emptyStateTemplate", new Element("template", "emptyStateTemplate"));
  elements.get("emptyStateTemplate").content = { cloneNode() { return new Element("div", "emptyState"); } };
  document.getElementById = (id) => elements.get(id) || null;
  document.body = new Element("body"); document.activeElement = document.body;
  document.createElement = (tag) => {
    const node = new Element(tag);
    if (tag === "canvas") {
      const context = { globalAlpha: 1, drawImage() {}, fillText() {}, save() {}, restore() {}, beginPath() {}, closePath() {}, clip() {}, moveTo() {}, lineTo() {}, scale() {}, translate() {}, rotate() {}, transform() {}, rect() {}, fillRect() {}, strokeRect() {} };
      Object.defineProperty(context, "filter", { set(v) { filters.push(v); } });
      node.getContext = () => context;
      node.toDataURL = () => "data:image/png;base64,preview";
      node.toBlob = (callback, type) => callback(new Blob(["pixels"], { type }));
    }
    return node;
  };
  const strip = elements.get("batchStrip");
  let stripHtml = "";
  Object.defineProperty(strip, "innerHTML", { get: () => stripHtml, set: (value) => {
    stripHtml = value;
    strip.previewButtons = Array.from(value.matchAll(/data-preview-id="([^"]+)"[^>]*><canvas width="(\d+)" height="(\d+)"/g), (match) => {
      const button = new Element("button"); button.dataset.previewId = match[1];
      button.previewCanvas = document.createElement("canvas"); button.previewCanvas.width = Number(match[2]); button.previewCanvas.height = Number(match[3]);
      return button;
    });
  } });
  class FakeImage {
    constructor() { this.complete = true; this.naturalWidth = 200; this.naturalHeight = 100; }
    set src(value) { this._src = value; if (this.onload) queueMicrotask(() => this.onload()); }
    get src() { return this._src; }
  }
  class FakeFileReader {
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buffer) => {
        this.result = "data:" + (blob.type || "application/octet-stream") + ";base64," + Buffer.from(buffer).toString("base64");
        this.onload();
      }).catch((error) => { this.error = error; this.onerror(); });
    }
  }
  const assetFetch = (url, ...args) => url === "./assets/default-watermark.jpg"
    ? Promise.resolve(new Response(fs.readFileSync(path.join(root, "src/assets/default-watermark.jpg")), { headers: { "Content-Type": "image/jpeg" } }))
    : fetch(url, ...args);
  const context = { document, window: options.window || {}, MI4MECore: core, MI4MEPreferences: preferences, MI4MEExportDestination: destination, MI4METheme: theme, Image: FakeImage, FileReader: FakeFileReader, Blob, URL, fetch: assetFetch, console, TextEncoder, indexedDB: options.indexedDB, localStorage: options.localStorage,
    setTimeout: () => 0, clearTimeout() {}, queueMicrotask, navigator: { platform: "Win32" },
    requestAnimationFrame: (fn) => fn() };
  let source = fs.readFileSync(path.join(root, "src/app.js"), "utf8");
  const marker = "  ensureAutoFrameNode();\n  state.objects.push";
  assert.ok(source.replace(/\r\n/g, "\n").includes(marker));
  source = source.replace(/\r\n/g, "\n").replace(marker,
    '  globalThis.__editor = { state, selectCanvasObject, setActiveTool, startCanvasGesture, finishCanvasGesture, finishSmartSelection, captureHistory, getLassoSessionIds() { return Array.from(lassoSessionAdjustmentIds); }, trackLassoAdjustment(id) { lassoSessionAdjustmentIds.add(id); }, setCanvasGesture(gesture) { canvasGesture = gesture; }, getCanvasGesture() { return canvasGesture; }, getSmartSelectionTask() { return activeSmartSelectionTask; }, setSmartSelectionTask(task, worker) { activeSmartSelectionTask = task; smartSelectionWorker = worker; }, enterImageEdit, exitImageEdit, createFrameForImage, createWorkspaceLayer, addFrame, frameSelection, wrapImageInFrame, addCanvasObject, deleteSelectedCanvasObjects, cloneSceneSelection, addFiles, renderAll, saveProjectInfo, loadProjectFile, renderAdjustedCanvas, drawSceneItem, renderExportBlob, renderPreviewCanvas, exportByMode, setPackaging, setExportMode, sharedAdjustmentsForPlacement, moveLayerSelection, undo, redo, setWatermark, importWatermarkLogo, workspaceWatermark, drawWatermark, flushPreferences, setDownload(fn) { downloadBlob = fn; }, setExportRunner(fn) { exportByMode = fn; } };\n' + marker);
  vm.runInNewContext(source, context, { filename: "app.js" });
  return { ...context.__editor, el: (id) => elements.get(id), document, filters, swatches };
}

function fixture(app) {
  const image = { id: "asset", name: "image.png", width: 200, height: 100, size: 1,
    url: "data:image/png;base64,AA==", file: new Blob(["x"], { type: "image/png" }),
    sourceImage: { complete: true, naturalWidth: 200, naturalHeight: 100 },
    settings: { width: 200, height: 100, ...core.normalizeAdjustments() }, localAdjustments: [] };
  app.state.images.push(image);
  const { frame, placement } = app.createFrameForImage(image, null, 0);
  app.state.canvasZoom = 1;
  app.renderAll();
  return { image, frame, placement };
}

function lassoRegion(id, brightness = 0) {
  const polygon = [{ x: 0.1, y: 0.1 }, { x: 0.8, y: 0.1 }, { x: 0.8, y: 0.8 }, { x: 0.1, y: 0.8 }];
  return {
    id, polygon, displayPolygon: polygon.map((point) => ({ ...point })),
    settings: { brightness, contrast: 0, saturation: 0, temperature: 0 },
    mask: { x: 0.1, y: 0.1, width: 0.7, height: 0.7, pixelWidth: 1, pixelHeight: 1, data: "gA==" }
  };
}

function browserStorage() {
  const local = new Map(), assets = new Map();
  const localStorage = { getItem(key) { return local.get(key) ?? null; }, setItem(key, value) { local.set(key, value); } };
  const db = { close() {}, transaction() {
    const tx = { objectStore() { return {
      put(value, key) { assets.set(key, structuredClone(value)); return {}; },
      get(key) { return { result: assets.get(key) }; }
    }; } };
    queueMicrotask(() => tx.oncomplete());
    return tx;
  } };
  const indexedDB = { open() { const request = { result: db }; queueMicrotask(() => request.onsuccess()); return request; } };
  return { localStorage, indexedDB, local, assets };
}

test("Escape clears temporary smart lasso state and leaves committed regional edits intact", () => {
  const app = editor();
  const { image, placement } = fixture(app);
  app.selectCanvasObject(placement.id, false, true);
  app.setActiveTool("lasso");

  const temporary = lassoRegion("temporary-region");
  const committed = lassoRegion("committed-region", 24);
  image.localAdjustments = [temporary, committed];
  app.trackLassoAdjustment(temporary.id);
  app.trackLassoAdjustment(committed.id);
  app.state.activeLocalAdjustmentId = temporary.id;
  app.setCanvasGesture({ type: "lasso-region", clientPoints: [{ x: 30, y: 30 }] });
  app.el("lassoBox").hidden = false;
  app.el("lassoOverlay").hidden = false;
  app.el("lassoPath").setAttribute("d", "M30 30 L40 40");
  app.renderAll();
  assert.match(app.el("boardWorld").innerHTML, /adjustment-boundary/);
  const manualMask = { ...committed.mask };
  app.captureHistory();
  committed.mask = { ...manualMask, data: "pA==" };
  app.renderAll();

  let workerTerminated = false;
  const task = { adjustmentId: temporary.id, timer: 10 };
  app.setSmartSelectionTask(task, { terminate() { workerTerminated = true; } });
  app.document.emit("keydown", { key: "Escape", ctrlKey: false, metaKey: false, altKey: false, shiftKey: false });

  assert.equal(app.state.activeTool, "select");
  assert.equal(app.state.editMode, "select");
  assert.equal(app.state.activeLocalAdjustmentId, null);
  assert.equal(app.getCanvasGesture(), null);
  assert.equal(app.getSmartSelectionTask(), null);
  assert.equal(workerTerminated, true);
  assert.equal(app.getLassoSessionIds().length, 0);
  assert.equal(app.el("lassoBox").hidden, true);
  assert.equal(app.el("lassoOverlay").hidden, true);
  assert.equal(app.el("lassoPath").getAttribute("d"), "");
  assert.equal(image.localAdjustments.some((region) => region.id === temporary.id), false);
  assert.equal(JSON.stringify(image.localAdjustments.find((region) => region.id === committed.id).mask), JSON.stringify({ ...manualMask, data: "pA==" }));
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);

  app.finishSmartSelection(task, { accepted: true, mask: new Uint8Array([255]), boundary: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }] });
  const currentImage = () => app.state.images.find((entry) => entry.id === "asset");
  app.undo();
  assert.equal(JSON.stringify(currentImage().localAdjustments.find((region) => region.id === committed.id).mask), JSON.stringify(manualMask));
  assert.equal(currentImage().localAdjustments.some((region) => region.id === temporary.id), false);
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);
  app.redo();
  assert.equal(JSON.stringify(currentImage().localAdjustments.find((region) => region.id === committed.id).mask), JSON.stringify({ ...manualMask, data: "pA==" }));
  assert.equal(currentImage().localAdjustments.some((region) => region.id === temporary.id), false);
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);
  app.setActiveTool("lasso");
  assert.equal(app.getLassoSessionIds().length, 0);
  assert.equal(app.state.activeLocalAdjustmentId, null);
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);
  assert.equal(currentImage().localAdjustments.some((region) => region.id === temporary.id), false);
  assert.equal(JSON.stringify(currentImage().localAdjustments.find((region) => region.id === committed.id).mask), JSON.stringify({ ...manualMask, data: "pA==" }));
});

test("switching from lasso to any other tool discards temporary selection state", () => {
  const app = editor();
  const { image, placement } = fixture(app);
  app.selectCanvasObject(placement.id, false, true);
  app.setActiveTool("lasso");
  const temporary = lassoRegion("tool-switch-region");
  image.localAdjustments.push(temporary);
  app.trackLassoAdjustment(temporary.id);
  app.state.activeLocalAdjustmentId = temporary.id;
  app.setCanvasGesture({ type: "lasso-region", clientPoints: [{ x: 50, y: 50 }] });
  app.el("lassoOverlay").hidden = false;
  app.setActiveTool("rect");

  assert.equal(app.state.activeTool, "rect");
  assert.equal(app.state.editMode, "select");
  assert.equal(app.state.activeLocalAdjustmentId, null);
  assert.equal(app.getCanvasGesture(), null);
  assert.equal(app.getLassoSessionIds().length, 0);
  assert.equal(image.localAdjustments.some((region) => region.id === temporary.id), false);
  assert.equal(app.el("lassoOverlay").hidden, true);

  app.setActiveTool("lasso");
  assert.equal(app.state.editMode, "lasso");
  assert.equal(app.state.activeLocalAdjustmentId, null);
  assert.equal(app.getLassoSessionIds().length, 0);
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);
});

test("select tool clears lasso data and repeated sessions do not accumulate overlays or history", () => {
  const app = editor();
  const { image, placement } = fixture(app);
  app.selectCanvasObject(placement.id, false, true);

  for (let index = 0; index < 4; index++) {
    app.setActiveTool("lasso");
    const temporary = lassoRegion("repeat-region-" + index);
    image.localAdjustments.push(temporary);
    app.trackLassoAdjustment(temporary.id);
    app.state.activeLocalAdjustmentId = temporary.id;
    app.captureHistory();
    app.renderAll();
    assert.match(app.el("boardWorld").innerHTML, /adjustment-boundary/);

    app.setActiveTool("select");
    assert.equal(app.state.editMode, "select");
    assert.equal(app.state.activeLocalAdjustmentId, null);
    assert.equal(image.localAdjustments.some((region) => region.id === temporary.id), false);
    assert.equal(app.state.history.length, 0);
    assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);

    app.setActiveTool("lasso");
    assert.equal(app.getLassoSessionIds().length, 0);
    assert.doesNotMatch(app.el("boardWorld").innerHTML, /adjustment-boundary/);
    app.setActiveTool("select");
  }
});

test("new projects have only the selected Auto layer and an independent default workspace layer", () => {
  const app = editor();
  assert.deepEqual(Array.from(app.state.objects, (item) => item.name), ["AUTO LAYER", "LAYER"]);
  assert.deepEqual(Array.from(app.state.selectedObjectIds), ["mi4me-auto-frame"]);
  assert.equal(app.state.objects[1].type, "workspace-layer");
  assert.equal(app.state.objects[1].width, undefined);
  app.renderAll(); app.renderAll();
  assert.equal(app.state.objects.length, 2);
  assert.equal(app.createWorkspaceLayer().name, "Layer 1");
});

test("appearance and accent update independently, follow the system, and round-trip without editing content", async () => {
  const storage = browserStorage(), media = { matches: false, addEventListener(_, fn) { this.changed = fn; } };
  const app = editor({ ...storage, window: { matchMedia: () => media } });
  await new Promise(setImmediate);
  const before = JSON.stringify(app.state.objects);
  app.swatches[2].click();
  app.el("appearanceSelect").value = "system"; app.el("appearanceSelect").emit("change");
  media.matches = true; media.changed();
  assert.equal(app.document.documentElement.dataset.appearance, "dark");
  assert.equal(app.state.accentColor, "#F1A386");
  assert.equal(app.swatches[2].getAttribute("aria-pressed"), "true");
  app.swatches[4].click();
  assert.equal(app.state.appearanceMode, "system");
  assert.equal(app.document.documentElement.dataset.appearance, "dark");
  media.matches = false; media.changed();
  assert.equal(app.document.documentElement.dataset.appearance, "light");
  assert.equal(JSON.stringify(app.state.objects), before);
  await app.flushPreferences();
  const reopened = editor(storage); await new Promise(setImmediate);
  assert.equal(reopened.state.accentColor, "#7DD1F3");
  assert.equal(reopened.state.appearanceMode, "system");
  let saved; app.setDownload((blob) => { saved = blob; }); await app.saveProjectInfo();
  app.swatches[0].click(); app.el("appearanceSelect").value = "dark"; app.el("appearanceSelect").emit("change");
  await app.loadProjectFile(saved);
  assert.equal(app.state.accentColor, "#7DD1F3"); assert.equal(app.state.appearanceMode, "system");
  await app.loadProjectFile(new Blob([JSON.stringify({ app: "MI4ME", images: [], objects: [] })]));
  assert.equal(app.state.accentColor, "#238965"); assert.equal(app.state.appearanceMode, "light");
});

test("settings folder applies to every export scope and both packages, with download fallback", async () => {
  const handles = new Map(), files = new Map();
  const db = { open() {
    const request = { result: { close() {}, transaction() {
      const tx = { objectStore() { return {
        put(value, key) { handles.set(key, value); return {}; },
        get(key) { return { result: handles.get(key) }; }
      }; } };
      queueMicrotask(() => tx.oncomplete()); return tx;
    } } };
    queueMicrotask(() => request.onsuccess()); return request;
  } };
  let fail = false;
  const folder = { name: "Render output", async queryPermission() { return "granted"; },
    async requestPermission() { return "granted"; }, async getFileHandle(name, options) {
      if (!options && !files.has(name)) throw Object.assign(Error(), { name: "NotFoundError" });
      return { async createWritable() { return {
        async write(blob) { if (fail) throw Error("disk unavailable"); files.set(name, blob); },
        async close() {}, async abort() {}
      }; } };
    } };
  const app = editor({ indexedDB: db, window: { showDirectoryPicker: async () => folder } });
  await new Promise(setImmediate);
  app.el("settingsMenuButton").click();
  assert.equal(app.el("settingsPopover").hidden, false);
  app.el("chooseExportFolder").click(); await new Promise(setImmediate);
  assert.equal(app.el("exportDestinationName").textContent, "Render output");
  let settings; app.setDownload((blob) => { settings = blob; });
  await app.saveProjectInfo();
  assert.equal(JSON.parse(await settings.text()).exportDestination.name, "Render output");
  app.el("resetExportFolder").click();
  assert.equal(app.el("exportDestinationName").textContent, "로컬 저장");
  await app.loadProjectFile(settings);
  assert.equal(app.el("exportDestinationName").textContent, "Render output");
  const { frame } = fixture(app);
  app.selectCanvasObject(frame.id, false, true);
  const downloads = []; app.setDownload((blob, name) => downloads.push(name));
  for (const mode of ["selection", "layers", "all"]) {
    for (const packaging of ["individual", "zip"]) {
      app.setPackaging(packaging); const before = files.size;
      await app.exportByMode(mode);
      assert.equal(files.size, before + 1);
    }
  }
  assert.equal(downloads.length, 0);
  fail = true; app.setPackaging("individual");
  await app.exportByMode("all");
  assert.equal(downloads.length, 1);
  assert.equal(app.el("exportDestinationName").textContent, "로컬 저장");
});

test("frame names are shared across automatic, manual and duplicate creation", () => {
  const app = editor(), { frame } = fixture(app);
  assert.equal(frame.name, "Frame");
  app.addFrame(120, 80, "Slide preset");
  assert.equal(app.state.objects.filter((item) => item.type === "frame").at(-1).name, "Frame 1");
  frame.name = "fRaMe 3";
  app.cloneSceneSelection([frame.id], 24);
  assert.equal(app.state.objects.filter((item) => item.type === "frame").at(-1).name, "Frame");
  const image = { id: "second", name: "second.png", width: 200, height: 100, settings: {} };
  assert.equal(app.createFrameForImage(image, null, 1).frame.name, "Frame 2");
  assert.equal(frame.name, "fRaMe 3");
});

test("toolbar preference preserves the current tool and round-trips through browser and project settings", async () => {
  const storage = browserStorage(), app = editor(storage);
  await new Promise(setImmediate);
  app.state.activeTool = "rect";
  app.el("collapseToolbar").click();
  assert.equal(app.state.toolbarCollapsed, true);
  assert.equal(app.state.activeTool, "rect");
  assert.equal(app.el("toolbarRestore").hidden, false);
  await app.flushPreferences();
  const reopened = editor(storage);
  await new Promise(setImmediate);
  assert.equal(reopened.state.toolbarCollapsed, true);
  let saved; app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  app.el("restoreToolbar").click();
  assert.equal(app.state.toolbarCollapsed, false);
  assert.equal(app.state.activeTool, "rect");
  await app.loadProjectFile(saved);
  assert.equal(app.state.toolbarCollapsed, true);
  assert.equal(app.state.objects.length, 2);
});

test("loading preserves existing layers and merges duplicate Auto containers without losing children", async () => {
  const app = editor();
  const project = { app: "MI4ME", projectName: "기존 작업", images: [], objects: [
    { id: "mi4me-auto-frame", type: "auto-frame", name: "AUTO LAYER", locked: true, visible: false },
    { id: "old-auto", type: "auto-frame", name: "AUTO LAYER" },
    { id: "old-frame", type: "frame", name: "기존 프레임", parentId: "old-auto", width: 20, height: 10 },
    { id: "custom-layer", type: "workspace-layer", name: "기존 레이어" }
  ] };
  await app.loadProjectFile(new Blob([JSON.stringify(project)]));
  assert.equal(app.el("projectName").value, "기존 작업");
  assert.equal(app.state.objects.filter((item) => item.type === "auto-frame").length, 1);
  assert.equal(app.state.objects.find((item) => item.id === "old-frame").parentId, "mi4me-auto-frame");
  assert.equal(app.state.objects.find((item) => item.id === "old-frame").name, "기존 프레임");
  assert.equal(app.state.objects[0].locked, true); assert.equal(app.state.objects[0].visible, false);
  assert.equal(app.state.objects.filter((item) => item.type === "workspace-layer").length, 1);
  assert.equal(app.state.objects.find((item) => item.id === "custom-layer").name, "기존 레이어");
});

test("workspace plus creates logical layers, imports at native size and keeps Auto settings separate", async () => {
  const app = editor();
  app.el("addImageButton").click();
  const layer = app.state.objects.filter((item) => item.type === "workspace-layer").at(-1);
  assert.equal(layer.name, "Layer 1"); assert.equal(layer.width, undefined);
  assert.equal(app.state.selectedObjectIds[0], layer.id);
  app.state.autoFrame.adjustments.brightness = 35;
  await app.addFiles([new File(["image"], "work.png", { type: "image/png" })]);
  const placement = app.state.objects.find((item) => item.type === "image");
  assert.equal(placement.parentId, layer.id); assert.equal(placement.width, 200); assert.equal(placement.height, 100);
  assert.equal(placement.fillMode, "original"); assert.equal(app.sharedAdjustmentsForPlacement(placement), null);
  assert.equal(app.state.objects.filter((item) => item.type === "frame").length, 0);
  app.el("addImageButton").click();
  assert.equal(app.state.objects.filter((item) => item.type === "workspace-layer").at(-1).name, "Layer 2");
  app.cloneSceneSelection(app.state.selectedObjectIds, 24);
  assert.equal(app.state.objects.filter((item) => item.type === "workspace-layer").at(-1).name, "Layer 3");
});

test("deleting a frame removes its whole subtree in one undoable operation", () => {
  const app = editor(), { frame, placement, image } = fixture(app);
  const layer = app.createWorkspaceLayer();
  app.moveLayerSelection([frame.id], layer.id, "inside");
  const nested = core.normalizeObject({ id: "nested", type: "frame", parentId: frame.id, x: 5, y: 9, width: 80, height: 60, rotation: 17 });
  const shape = core.normalizeObject({ id: "shape", type: "rect", parentId: nested.id, x: 3, y: 4, width: 20, height: 30 });
  app.state.objects.push(nested, shape);
  core.setParent(nested, frame.id, app.state.objects);
  core.setParent(shape, nested.id, app.state.objects);
  core.setParent(placement, nested.id, app.state.objects);
  image.settings.temperature = 12.3;
  app.selectCanvasObject(frame.id, false, true);
  const before = JSON.stringify(app.state.objects), history = app.state.history.length;
  app.deleteSelectedCanvasObjects();
  assert.equal(app.state.history.length, history + 1);
  assert.equal(app.state.objects.some((item) => [frame.id, nested.id, shape.id, placement.id].includes(item.id)), false);
  assert.equal(app.state.images.length, 0);
  assert.ok(app.state.objects.some((item) => item.id === layer.id));
  app.undo();
  assert.deepEqual(JSON.parse(JSON.stringify(app.state.objects)), JSON.parse(before));
  assert.equal(app.state.images[0].settings.temperature, 12.3);
  app.redo();
  assert.equal(app.state.objects.some((item) => item.id === nested.id), false);
});

test("moving an Auto frame into a workspace preserves its current appearance independently", () => {
  const app = editor(), { frame, placement, image } = fixture(app);
  app.state.autoFrame.adjustments.brightness = 20;
  image.settings.contrast = 8;
  const before = core.adjustmentLevels(app.sharedAdjustmentsForPlacement(placement), image.settings);
  const layer = app.createWorkspaceLayer();
  app.moveLayerSelection([frame.id], layer.id, "inside");
  const after = core.adjustmentLevels(app.sharedAdjustmentsForPlacement(placement), image.settings);
  assert.deepEqual(JSON.parse(JSON.stringify(after)), JSON.parse(JSON.stringify(before)));
  app.state.autoFrame.adjustments.brightness = -50;
  assert.equal(core.adjustmentLevels(app.sharedAdjustmentsForPlacement(placement), image.settings)[0].brightness, 20);
  app.undo();
  const restored = app.state.objects.find((item) => item.id === placement.id);
  assert.equal(restored.detachedAdjustments, undefined);
});

test("workspace layers and their hierarchy survive manual project save and load", async () => {
  const app = editor();
  const layer = app.createWorkspaceLayer();
  layer.name = "Portfolio";
  await app.addFiles([new File(["pixels"], "render.png", { type: "image/png" })]);
  const image = app.state.objects.find((item) => item.type === "image");
  let saved; app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  const reopened = editor();
  await reopened.loadProjectFile(saved);
  assert.equal(reopened.state.objects.find((item) => item.id === layer.id).name, "Portfolio");
  assert.equal(reopened.state.objects.find((item) => item.id === image.id).parentId, layer.id);
  assert.equal(reopened.state.objects.find((item) => item.id === layer.id).width, undefined);
  assert.equal(reopened.state.images.length, 1);
});

test("Auto Frame, export controls and custom logo survive reopening without restoring the canvas", async () => {
  const storage = browserStorage();
  const first = editor(storage);
  await new Promise(setImmediate);
  assert.equal(first.state.autoFrame.defaultWidth, 700);
  assert.equal(first.state.autoFrame.defaultHeight, 525);
  assert.equal(first.state.autoFrame.aspectLocked, true);
  assert.equal(first.state.autoFrame.aspectRatio, "4:3");
  fixture(first);
  first.el("autoFrameWidth").value = "1200"; first.el("autoFrameWidth").emit("input");
  first.state.autoFrame.frameSpacing = 42;
  first.selectCanvasObject("mi4me-auto-frame", false, true);
  first.el("auto-temperatureNumber").value = "12.3"; first.el("auto-temperatureNumber").emit("change");
  first.el("formatSelect").value = "image/webp"; first.el("formatSelect").emit("change");
  first.el("qualitySlider").value = "72"; first.el("qualitySlider").emit("input");
  first.setExportMode("selection"); first.setPackaging("zip");
  await first.importWatermarkLogo(new File(["custom logo"], "custom.png", { type: "image/png" }));
  first.setWatermark({ enabled: true, type: "image", position: 1, logoSize: 8 });
  await first.flushPreferences();
  const raw = storage.local.get(preferences.storageKey), stored = JSON.parse(raw);
  assert.equal(raw.includes("base64"), false);
  assert.equal(stored.autoFrame.layoutOrigin, undefined);
  assert.equal(stored.watermark.logo.dataUrl, undefined);
  assert.ok(storage.assets.get("logo:" + stored.watermark.logo.assetId).dataUrl);
  const reopened = editor(storage);
  await new Promise(setImmediate);
  assert.equal(reopened.state.autoFrame.defaultWidth, 1200);
  assert.equal(reopened.state.autoFrame.defaultHeight, 900);
  assert.equal(reopened.state.autoFrame.frameSpacing, 42);
  assert.equal(reopened.state.autoFrame.adjustments.temperature, 12.3);
  assert.equal(reopened.state.output.format, "image/webp"); assert.equal(reopened.state.output.quality, .72);
  assert.equal(reopened.state.exportMode, "selection"); assert.equal(reopened.state.packaging, "zip");
  assert.equal(reopened.state.watermark.logo.dataUrl, "data:image/png;base64,Y3VzdG9tIGxvZ28=");
  assert.equal(reopened.state.watermark.enabled, true);
  assert.equal(reopened.state.images.length, 0); assert.equal(reopened.state.objects.length, 2);
});

test("manual project import updates browser preferences and bundled logo is portable", async () => {
  const storage = browserStorage(), first = editor(storage);
  await new Promise(setImmediate);
  let saved; first.setDownload((blob) => { saved = blob; });
  await first.saveProjectInfo();
  const data = JSON.parse(await saved.text());
  assert.match(data.watermark.logo.dataUrl, /^data:image\/jpeg;base64,/);
  assert.equal(Buffer.from(data.watermark.logo.dataUrl.split(",")[1], "base64")
    .equals(fs.readFileSync(path.join(root, "src/assets/default-watermark.jpg"))), true);
  data.autoFrame.defaultWidth = 800; data.autoFrame.defaultHeight = 600;
  data.output = { format: "image/jpeg", quality: .65 }; data.packaging = "zip";
  data.watermark = { enabled: true, type: "text", text: "Imported", fontFamily: "Georgia" };
  await first.loadProjectFile(new Blob([JSON.stringify(data)]));
  const reopened = editor(storage);
  await new Promise(setImmediate);
  assert.equal(reopened.state.autoFrame.defaultWidth, 800);
  assert.equal(reopened.state.output.format, "image/jpeg"); assert.equal(reopened.state.output.quality, .65);
  assert.equal(reopened.state.packaging, "zip"); assert.equal(reopened.state.watermark.text, "Imported");
  assert.equal(reopened.state.images.length, 0);
});

test("corrupt and unavailable browser storage leave editing and manual save usable", async () => {
  const storage = browserStorage();
  storage.local.set(preferences.storageKey, "{broken");
  const first = editor(storage);
  await new Promise(setImmediate);
  assert.equal(first.state.autoFrame.defaultWidth, 700);
  const unavailable = editor({ localStorage: { getItem() { throw Error("denied"); }, setItem() { throw Error("quota"); } } });
  await new Promise(setImmediate);
  unavailable.setWatermark({ enabled: true, text: "Still works" });
  await unavailable.flushPreferences();
  let saved; unavailable.setDownload((blob) => { saved = blob; });
  await unavailable.saveProjectInfo();
  assert.equal(JSON.parse(await saved.text()).watermark.text, "Still works");
});

function imageTarget(id) {
  const node = { dataset: { objectId: id }, closest(selector) {
    return selector === ".canvas-image-item[data-object-id]" || selector === "[data-object-id]" ? node : null;
  } };
  return node;
}

test("watermark controls toggle independently, update live and preserve settings while off", () => {
  const app = editor();
  const { frame } = fixture(app);
  const toggle = app.el("watermarkToggle"), panel = app.el("watermarkPanel");
  toggle.emit("click");
  assert.equal(panel.hidden, false);
  assert.equal(app.state.watermark.enabled, true);
  const text = app.el("watermarkText"); text.value = "Studio & Co"; text.emit("input");
  panel.positionButtons[0].emit("click");
  assert.equal(app.state.watermark.position, 0);
  assert.match(app.workspaceWatermark(frame), /Studio &amp; Co/);
  app.el("watermarkClose").emit("click");
  assert.equal(panel.hidden, true);
  toggle.emit("click");
  assert.equal(app.workspaceWatermark(frame), "");
  assert.equal(app.state.watermark.text, "Studio & Co");
  toggle.emit("click");
  assert.equal(panel.hidden, true);
  assert.equal(toggle.getAttribute("aria-checked"), "true");
});

test("watermark is rendered once per frame or independent export, and never on child overlays", async () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  app.setWatermark({ enabled: true, text: "Signature" });
  assert.equal(app.workspaceWatermark(placement), "");
  assert.equal((app.el("boardWorld").innerHTML.match(/class="watermark-overlay"/g) || []).length, 1);
  await new Promise(setImmediate);
  const calls = [], create = app.document.createElement;
  app.document.createElement = (tag) => {
    const element = create(tag);
    if (tag === "canvas") element.getContext("2d").fillText = (...args) => calls.push(args);
    return element;
  };
  await app.renderExportBlob(frame, { format: "image/png", quality: 1 });
  assert.equal(calls.length, 1);
  calls.length = 0;
  await app.renderExportBlob(placement, { format: "image/png", quality: 1 });
  assert.equal(calls.length, 1);
  calls.length = 0;
  app.setWatermark({ enabled: false });
  await new Promise(setImmediate);
  await app.renderExportBlob(frame, { format: "image/png", quality: 1 });
  assert.equal(calls.length, 0);
});

test("logo watermark and preferences round-trip through project settings", async () => {
  const app = editor();
  fixture(app);
  await app.importWatermarkLogo(new File(["logo"], "signature.png", { type: "image/png" }));
  app.setWatermark({ enabled: true, type: "image", logoSize: 7, opacity: 35, margin: 3, position: 2 });
  assert.equal(app.state.watermark.logo.name, "signature.png");
  assert.equal(app.state.watermark.logo.width, 200);
  let saved; app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  app.setWatermark({ enabled: false, logo: null });
  await app.loadProjectFile(saved);
  assert.equal(app.state.watermark.enabled, true);
  assert.equal(app.state.watermark.logo.dataUrl, "data:image/png;base64,bG9nbw==");
  assert.equal(app.state.watermark.logoSize, 7);
  assert.equal(app.state.watermark.position, 2);
});

test("automatic preferences restore watermark and export settings without workspace content", async () => {
  const values = new Map();
  const localStorage = { getItem(key) { return values.get(key) || null; }, setItem(key, value) { values.set(key, value); } };
  const db = { close() {}, transaction() {
    const tx = { objectStore() { return {
      put(value, key) { values.set(key, structuredClone(value)); return {}; },
      get(key) { return { result: values.get(key) }; }
    }; } };
    queueMicrotask(() => tx.oncomplete());
    return tx;
  } };
  const indexedDB = { open() { const request = { result: db }; queueMicrotask(() => request.onsuccess()); return request; } };
  const first = editor({ indexedDB, localStorage });
  await new Promise(setImmediate);
  fixture(first);
  first.setWatermark({ enabled: true, text: "Saved", fontFamily: "Georgia", position: 4, opacity: 25 });
  first.setPackaging("zip"); first.setExportMode("selection");
  await first.flushPreferences();
  const saved = JSON.parse(values.get(preferences.storageKey));
  assert.equal(saved.packaging, "zip");
  assert.equal(saved.images, undefined); assert.equal(saved.objects, undefined);
  assert.equal(saved.autoFrame.layoutOrigin, undefined);
  const second = editor({ indexedDB, localStorage });
  await new Promise(setImmediate);
  assert.equal(second.state.watermark.enabled, true);
  assert.equal(second.state.watermark.text, "Saved");
  assert.equal(second.state.watermark.fontFamily, "Georgia");
  assert.equal(second.state.watermark.position, 4);
  assert.equal(second.state.watermark.opacity, 25);
  assert.equal(second.state.packaging, "zip"); assert.equal(second.state.exportMode, "selection");
  assert.equal(second.state.images.length, 0); assert.equal(second.state.objects.length, 2);
});

test("logo rendering reuses the decoded image and preserves its proportions", async () => {
  const app = editor();
  await app.importWatermarkLogo(new File(["logo"], "logo.png", { type: "image/png" }));
  app.setWatermark({ enabled: true, type: "image" });
  const calls = [], ctx = { globalAlpha: 1, save() {}, restore() {}, drawImage(...args) { calls.push(args); } };
  await app.drawWatermark(ctx, 1920, 1080);
  await app.drawWatermark(ctx, 3840, 2160);
  assert.equal(calls[0][0], calls[1][0]);
  assert.equal(calls[0][3] / calls[0][4], 2);
  assert.equal(calls[1][3], calls[0][3] * 2);
});

test("Auto controls apply immediately, remain independent and survive undo", () => {
  const app = editor();
  const { image } = fixture(app);
  app.selectCanvasObject("mi4me-auto-frame", false, true);
  const slider = app.el("auto-brightnessSlider");
  slider.emit("pointerdown"); slider.value = "12.5"; slider.emit("input"); slider.emit("change");
  assert.equal(app.state.autoFrame.adjustments.brightness, 12.5);
  assert.equal(image.settings.brightness, 0);
  assert.match(app.el("boardWorld").innerHTML, /brightness\(106%\)/);
  const frame = app.state.objects.find((item) => item.type === "frame");
  app.selectCanvasObject(frame.id, false, true);
  const number = app.el("contrastNumber");
  number.value = "23.4"; number.emit("change");
  assert.equal(image.settings.contrast, 23.4);
  assert.equal(app.state.autoFrame.adjustments.brightness, 12.5);
  assert.match(app.el("boardWorld").innerHTML, /contrast\(114\.04%\)/);
  app.el("resetAdjustmentsButton").emit("click");
  assert.equal(image.settings.contrast, 0);
  assert.equal(app.state.autoFrame.adjustments.brightness, 12.5);
  app.undo();
  assert.equal(app.state.images[0].settings.contrast, 23.4);
});

test("double click shows separate selection handles while the image stays inside its frame", () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  const canvas = app.el("canvasArea");
  const target = imageTarget(placement.id);
  const frameBefore = JSON.stringify(frame);
  canvas.emit("pointerdown", { target, clientX: 300, clientY: 300 });
  canvas.emit("pointerup", { target, clientX: 300, clientY: 300 });
  assert.equal(app.state.selectedObjectIds[0], frame.id);
  assert.equal(app.state.imageEditId, null);
  canvas.emit("pointerdown", { target, clientX: 300, clientY: 300 });
  canvas.emit("pointerup", { target, clientX: 300, clientY: 300 });
  assert.equal(app.state.selectedObjectIds[0], placement.id);
  const markup = app.el("boardWorld").innerHTML;
  assert.match(markup, /frame-viewport/);
  assert.match(markup, /image-edit-selection/);
  assert.doesNotMatch(markup.split('class="canvas-object image-edit-selection"')[1], /<img/);
  const x = placement.x;
  canvas.emit("pointerdown", { target, clientX: 300, clientY: 300 });
  canvas.emit("pointermove", { target, clientX: 337, clientY: 329 });
  canvas.emit("pointerup", { target, clientX: 337, clientY: 329 });
  assert.notEqual(placement.x, x);
  assert.equal(JSON.stringify(frame), frameBefore);
  app.document.emit("keydown", { key: "Escape" });
  assert.equal(app.state.imageEditId, null);
  assert.equal(app.state.selectedObjectIds[0], frame.id);
  assert.doesNotMatch(app.el("boardWorld").innerHTML, /image-edit-selection/);
});

test("project name Enter respects IME and confirms on blur", () => {
  const app = editor();
  const name = app.el("projectName");
  name.value = " 새 이름 ";
  name.emit("compositionstart");
  name.emit("keydown", { key: "Enter", isComposing: true });
  assert.equal(name.value, " 새 이름 ");
  name.emit("compositionend");
  name.emit("keydown", { key: "Enter" });
  assert.equal(name.value, "새 이름");
  name.value = "다른 이름"; name.emit("blur");
  assert.equal(name.value, "다른 이름");
});

test("settings round-trip restores shared values and older files use neutral defaults", async () => {
  const app = editor();
  const { image } = fixture(app);
  app.selectCanvasObject("mi4me-auto-frame", false, true);
  const slider = app.el("auto-temperatureNumber");
  slider.value = "-12.3"; slider.emit("change");
  image.settings.saturation = 18;
  let saved;
  app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  const data = JSON.parse(await saved.text());
  assert.equal(data.autoFrame.adjustments.temperature, -12.3);
  assert.equal(data.images[0].settings.saturation, 18);
  app.state.autoFrame.adjustments.temperature = 0;
  await app.loadProjectFile(saved);
  assert.equal(app.state.autoFrame.adjustments.temperature, -12.3);
  assert.equal(app.state.images[0].settings.saturation, 18);
  delete data.autoFrame.adjustments;
  await app.loadProjectFile(new Blob([JSON.stringify(data)], { type: "application/json" }));
  assert.equal(app.state.autoFrame.adjustments.temperature, 0);
  assert.equal(app.state.images[0].settings.saturation, 18);
});

test("image corner resize preserves ratio and leaves the parent frame unchanged", () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  app.enterImageEdit(placement);
  const before = JSON.stringify(frame);
  const ratio = placement.width / placement.height;
  const width = placement.width;
  const handle = { dataset: { objectId: placement.id, imageResize: "se" }, closest(selector) {
    return selector === "[data-image-resize]" || selector === "[data-object-id]" || selector === "button" ? handle : null;
  } };
  const x = frame.x + placement.x + placement.width;
  const y = frame.y + placement.y + placement.height;
  const canvas = app.el("canvasArea");
  canvas.emit("pointerdown", { target: handle, clientX: x, clientY: y, shiftKey: true });
  canvas.emit("pointermove", { target: handle, clientX: x + 150, clientY: y + 80, shiftKey: true });
  canvas.emit("pointerup", { target: handle, clientX: x + 150, clientY: y + 80, shiftKey: true });
  assert.ok(placement.width > width);
  assert.ok(Math.abs(placement.width / placement.height - ratio) < 0.00001);
  assert.equal(JSON.stringify(frame), before);
});

function resizeGesture(app, placement, edge, moves, modifiers = {}) {
  const handle = { dataset: { objectId: placement.id, imageResize: edge }, closest(selector) {
    return selector === "[data-image-resize]" || selector === "[data-object-id]" ? handle : null;
  } };
  const canvas = app.el("canvasArea");
  canvas.emit("pointerdown", { target: handle, clientX: 400, clientY: 400, ...modifiers });
  for (const move of moves) canvas.emit("pointermove", { target: handle, clientX: 400 + move[0], clientY: 400 + move[1], ...(move[2] || modifiers) });
  const last = moves[moves.length - 1];
  canvas.emit("pointerup", { target: handle, clientX: 400 + last[0], clientY: 400 + last[1], ...(last[2] || modifiers) });
}

test("all image edges resize on their own axis and anchor the opposite edge", () => {
  for (const [edge, dx, dy] of [["w", -70, 35], ["e", 70, 35], ["n", 35, -50], ["s", 35, 50]]) {
    const app = editor();
    const { frame, placement } = fixture(app);
    app.enterImageEdit(placement);
    const original = { x: placement.x, y: placement.y, width: placement.width, height: placement.height };
    const frameBefore = JSON.stringify(frame);
    resizeGesture(app, placement, edge, [[dx, dy]]);
    if (edge === "w" || edge === "e") {
      assert.equal(placement.height, original.height);
      assert.equal(placement.y, original.y);
      assert.equal(placement.width, original.width + 70);
      if (edge === "w") assert.equal(placement.x + placement.width, original.x + original.width);
      else assert.equal(placement.x, original.x);
    } else {
      assert.equal(placement.width, original.width);
      assert.equal(placement.x, original.x);
      assert.equal(placement.height, original.height + 50);
      if (edge === "n") assert.equal(placement.y + placement.height, original.y + original.height);
      else assert.equal(placement.y, original.y);
    }
    assert.equal(JSON.stringify(frame), frameBefore);
    assert.match(app.el("boardWorld").innerHTML, /frame-viewport/);
  }
});

test("Shift preserves image ratios on every edge and corner, including modifier changes", () => {
  for (const edge of ["w", "e", "n", "s", "nw", "ne", "sw", "se"]) {
    const app = editor();
    const { placement } = fixture(app);
    app.enterImageEdit(placement);
    const ratio = placement.width / placement.height;
    const dx = edge.includes("w") ? -60 : 60;
    const dy = edge.includes("n") ? -40 : 40;
    resizeGesture(app, placement, edge, [[dx, dy]], { shiftKey: true });
    assert.ok(Math.abs(placement.width / placement.height - ratio) < 1e-8, edge);
  }
  const app = editor();
  const { placement } = fixture(app);
  app.enterImageEdit(placement);
  const initial = placement.width;
  resizeGesture(app, placement, "e", [[50, 0], [50, 0, { shiftKey: true }], [100, 0, { shiftKey: true }], [100, 0, {}], [130, 0, {}]]);
  assert.ok(Math.abs(placement.width - initial - 130) < 1e-8);
});

test("Ctrl edge and corner cropping retains source pixels and supports undo and redo", async () => {
  for (const edge of ["w", "e", "n", "s", "nw", "ne", "sw", "se"]) {
    const app = editor();
    const { image, frame, placement } = fixture(app);
    const originalFile = image.file;
    const frameBefore = JSON.stringify(frame);
    const width = placement.width, height = placement.height;
    app.enterImageEdit(placement);
    const dx = edge.includes("w") ? 20 : edge.includes("e") ? -20 : 0;
    const dy = edge.includes("n") ? 15 : edge.includes("s") ? -15 : 0;
    resizeGesture(app, placement, edge, [[dx, dy]], { ctrlKey: true });
    assert.ok(placement.cropRect.width < 1 || placement.cropRect.height < 1, edge);
    assert.equal(image.file, originalFile);
    assert.equal(JSON.stringify(frame), frameBefore);
    assert.match(app.el("boardWorld").innerHTML, /image-crop-window/);
    app.undo();
    const restored = app.state.objects.find((item) => item.id === placement.id);
    assert.equal(restored.width, width);
    assert.equal(restored.height, height);
    app.redo();
    assert.ok(app.state.objects.find((item) => item.id === placement.id).cropRect);
  }
});

test("expanding a Ctrl crop recovers original pixels and stops at the source boundary", () => {
  const app = editor();
  const { placement, image } = fixture(app);
  app.enterImageEdit(placement);
  const originalWidth = placement.width;
  resizeGesture(app, placement, "e", [[-100, 0]], { ctrlKey: true });
  assert.ok(placement.cropRect.width < 1);
  resizeGesture(app, placement, "e", [[200, 0]], { ctrlKey: true });
  assert.ok(Math.abs(placement.width - originalWidth) < 1e-8);
  assert.ok(Math.abs(placement.cropRect.width - 1) < 1e-8);
  assert.equal(image.sourceImage.naturalWidth, 200);
});

test("standalone images resize and locked images reject resize gestures", () => {
  const app = editor();
  const { placement } = fixture(app);
  placement.parentId = null; delete placement.parentFrameId;
  app.selectCanvasObject(placement.id, false, true);
  const width = placement.width;
  resizeGesture(app, placement, "w", [[-45, 0]]);
  assert.equal(placement.width, width + 45);
  placement.locked = true;
  resizeGesture(app, placement, "e", [[50, 0]]);
  assert.equal(placement.width, width + 45);
});

test("cropped image preview and export use the same source window", async () => {
  const app = editor();
  const { placement, image } = fixture(app);
  app.enterImageEdit(placement);
  resizeGesture(app, placement, "w", [[80, 0]], { ctrlKey: true });
  await new Promise(setImmediate);
  const crop = placement.cropRect;
  const draws = [];
  const create = app.document.createElement;
  app.document.createElement = (tag) => {
    const element = create(tag);
    if (tag === "canvas") {
      const context = element.getContext("2d");
      context.drawImage = (...args) => draws.push({ args, width: element.width, height: element.height });
    }
    return element;
  };
  const output = { globalAlpha: 1, save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, beginPath() {}, rect() {}, clip() {}, drawImage() {} };
  await app.drawSceneItem(output, placement, 1, null);
  const width = Math.round(placement.width), height = Math.round(placement.height);
  const exported = draws.find((draw) => draw.width === width);
  assert.ok(exported);
  assert.deepEqual(exported.args.slice(1), [-crop.x * width / crop.width, -crop.y * height / crop.height, width / crop.width, height / crop.height]);
  await new Promise(setImmediate);
  draws.length = 0;
  await app.renderPreviewCanvas(placement, 200, 100);
  const sourceDraw = draws.find((draw) => draw.args[0] === image.sourceImage);
  assert.ok(sourceDraw);
  const [, x, y, w, h] = sourceDraw.args;
  assert.ok(Math.abs(x / w + crop.x) < 1e-8);
  assert.ok(Math.abs(y / h + crop.y) < 1e-8);
  assert.ok(Math.abs(w * crop.width - sourceDraw.width) < 1e-8);
  assert.ok(Math.abs(h * crop.height - sourceDraw.height) < 1e-8);
});

test("export uses shared then individual adjustments only for associated images and clips frames", async () => {
  const app = editor();
  const { image, frame, placement } = fixture(app);
  image.settings.contrast = 20;
  app.state.autoFrame.adjustments.brightness = 30;
  const manual = core.normalizeObject({ id: "manual", name: "Manual", type: "frame", width: 200, height: 100 });
  const manualImage = core.normalizeObject({ id: "manual-image", name: "Image", type: "image", imageId: image.id, parentId: manual.id, width: 200, height: 100 });
  app.state.objects.push(manual, manualImage);
  assert.equal(app.sharedAdjustmentsForPlacement(placement).brightness, 30);
  assert.equal(app.sharedAdjustmentsForPlacement(manualImage), null);
  let clips = 0;
  const ctx = { globalAlpha: 1, save() {}, restore() {}, translate() {}, rotate() {}, fillRect() {},
    beginPath() {}, rect() {}, clip() { clips++; }, drawImage() {} };
  app.enterImageEdit(placement);
  app.filters.length = 0;
  await app.drawSceneItem(ctx, frame, 1, frame);
  const autoFilter = app.filters.find((value) => value.includes("brightness("));
  assert.ok(autoFilter.includes("brightness(114.4%)"));
  assert.ok(autoFilter.includes("contrast(112%)"));
  assert.ok(clips >= 1);
  app.filters.length = 0;
  await app.drawSceneItem(ctx, manual, 1, manual);
  const manualFilter = app.filters.find((value) => value.includes("brightness("));
  assert.ok(manualFilter.includes("contrast(112%)"));
  assert.ok(!manualFilter.includes("brightness(114.4%)"));
});

test("multi-import and clipboard paste inherit existing Auto settings without duplicate layers", async () => {
  const app = editor();
  const control = app.el("auto-saturationNumber");
  control.value = "17.5"; control.emit("change");
  const files = Array.from({ length: 10 }, (_, i) => new File(["x"], i + ".png", { type: "image/png" }));
  await app.addFiles(files);
  assert.equal(app.state.images.length, 10);
  const pasted = new File(["y"], "pasted.png", { type: "image/png" });
  const event = app.document.emit("paste", { clipboardData: { items: [], files: [pasted] } });
  assert.equal(event.defaultPrevented, true);
  for (let i = 0; i < 10 && app.state.images.length < 11; i++) await new Promise(setImmediate);
  assert.equal(app.state.images.length, 11);
  assert.equal(app.state.objects.filter((item) => item.type === "auto-frame").length, 1);
  for (const image of app.state.images) {
    const placement = app.state.objects.find((item) => item.type === "image" && item.imageId === image.id);
    assert.equal(app.sharedAdjustmentsForPlacement(placement).saturation, 17.5);
    assert.equal(image.settings.saturation, 0);
  }
});

test("export split button selects without exporting, executes active mode and restores it", async () => {
  const app = editor();
  const menu = app.el("exportModeMenu");
  const options = menu.exportOptions;
  const calls = [];
  app.setExportRunner((mode) => calls.push(mode));
  assert.equal(app.state.exportMode, "layers");
  app.el("exportMenuToggle").emit("click");
  assert.equal(menu.hidden, false);
  assert.deepEqual(calls, []);
  options[1].emit("click");
  assert.equal(menu.hidden, true);
  assert.equal(app.el("exportModeLabel").textContent, "레이어 내보내기");
  assert.equal(options[1].getAttribute("aria-checked"), "true");
  assert.equal(options[2].getAttribute("aria-checked"), "false");
  assert.deepEqual(calls, []);
  app.el("exportButton").emit("click");
  assert.deepEqual(calls, ["layers"]);
  let saved;
  app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  const data = JSON.parse(await saved.text());
  assert.equal(data.exportMode, "layers");
  options[0].emit("click");
  await app.loadProjectFile(saved);
  assert.equal(app.state.exportMode, "layers");
  app.el("exportButton").emit("click");
  assert.deepEqual(calls, ["layers", "layers"]);
  delete data.exportMode;
  await app.loadProjectFile(new Blob([JSON.stringify(data)]));
  assert.equal(app.state.exportMode, "all");
  assert.equal(options[2].getAttribute("aria-checked"), "true");
});

test("bracket shortcuts stack siblings, skip inputs and support undo and redo", () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  const other = core.normalizeObject({ id: "other", name: "Rectangle", type: "rect", parentId: frame.id, width: 20, height: 20 });
  app.state.objects.push(other);
  app.selectCanvasObject(placement.id, false, true);
  const order = () => Array.from(core.frontToBack(app.state.objects, frame.id), (item) => item.id);
  assert.deepEqual(order(), ["other", placement.id]);
  app.document.activeElement = app.el("projectName");
  app.document.activeElement.tagName = "INPUT";
  app.document.emit("keydown", { key: "]" });
  assert.deepEqual(order(), ["other", placement.id]);
  app.document.activeElement = app.document.body;
  assert.equal(app.document.emit("keydown", { key: "]" }).defaultPrevented, true);
  assert.deepEqual(order(), [placement.id, "other"]);
  app.undo(); assert.deepEqual(order(), ["other", placement.id]);
  app.redo(); assert.deepEqual(order(), [placement.id, "other"]);
  app.document.emit("keydown", { key: "[" });
  assert.deepEqual(order(), ["other", placement.id]);
  assert.equal(core.parentId(app.state.objects.find((item) => item.id === placement.id)), frame.id);
});

test("layer reparenting is undoable and frame exports include its rotation", async () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  frame.rotation = 35;
  const before = core.worldMatrix(app.state.objects, placement.id);
  app.moveLayerSelection([placement.id], null, "root");
  assert.equal(core.parentId(placement), null);
  core.worldMatrix(app.state.objects, placement.id).forEach((n, i) => assert.ok(Math.abs(n - before[i]) < 1e-8));
  app.undo();
  assert.equal(core.parentId(app.state.objects.find((item) => item.id === placement.id)), frame.id);
  const dimensions = [];
  const originalCreate = app.document.createElement;
  app.document.createElement = (tag) => {
    const node = originalCreate(tag);
    if (tag === "canvas") node.toBlob = (callback, type) => { dimensions.push([node.width, node.height]); callback(new Blob(["pixels"], { type })); };
    return node;
  };
  await app.renderExportBlob(app.state.objects.find((item) => item.id === frame.id));
  const angle = 35 * Math.PI / 180;
  assert.deepEqual(dimensions[0], [Math.round(frame.width * Math.cos(angle) + frame.height * Math.sin(angle)),
    Math.round(frame.width * Math.sin(angle) + frame.height * Math.cos(angle))]);
  await app.renderExportBlob(app.state.objects.find((item) => item.id === placement.id));
  assert.deepEqual(dimensions[1], [200, 100]);
});

test("batch previews show only object type captions and keep Auto grouping minimal", async () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  app.selectCanvasObject("mi4me-auto-frame", false, true);
  assert.equal(app.el("batchCount").textContent, 1);
  assert.match(app.el("batchStrip").innerHTML, /batch-auto-group/);
  assert.match(app.el("batchStrip").innerHTML, new RegExp('data-preview-id="' + frame.id + '"'));
  assert.match(app.el("batchStrip").innerHTML, /batch-type-label">프레임<\/span>/);
  assert.doesNotMatch(app.el("batchStrip").innerHTML, /Auto Frame|batch-group-heading/);
  app.selectCanvasObject(placement.id, false, true);
  assert.equal(app.el("batchCount").textContent, 1);
  assert.doesNotMatch(app.el("batchStrip").innerHTML, /batch-auto-group/);
  assert.match(app.el("batchStrip").innerHTML, new RegExp('data-preview-id="' + placement.id + '"'));
  assert.match(app.el("batchStrip").innerHTML, /batch-type-label">이미지<\/span>/);
  const old = app.el("batchStrip").previewButtons[0].previewCanvas;
  app.state.images[0].settings.brightness = 20;
  app.renderAll();
  assert.equal(app.el("batchStrip").previewButtons[0].previewCanvas, old);
  frame.visible = false;
  app.renderAll();
  assert.equal(app.el("batchCount").textContent, 0);
  await new Promise(setImmediate);
});

function rotationTarget(id) {
  const object = { getBoundingClientRect() { return { left: 0, top: 0, width: 1000, height: 800 }; } };
  const handle = { dataset: { objectId: id }, getBoundingClientRect: object.getBoundingClientRect, closest(selector) {
    if (selector === ".canvas-object") return object;
    if (selector === "[data-object-rotate]" || selector === "[data-object-id]" || selector.startsWith("button, ")) return handle;
    return null;
  } };
  return handle;
}

test("double-click rotation accepts absolute decimals, cancels, rejects invalid values and supports undo", () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  frame.rotation = 17; placement.rotation = 12.5;
  app.enterImageEdit(placement);
  const handle = rotationTarget(placement.id), canvas = app.el("canvasArea"), input = app.el("rotationAngleInput");
  function open() {
    canvas.emit("pointerdown", { target: handle, clientX: 500, clientY: 380 });
    canvas.emit("pointerup", { target: handle, clientX: 500, clientY: 380 });
    canvas.emit("pointerdown", { target: handle, clientX: 500, clientY: 380 });
  }
  open();
  assert.equal(app.el("rotationEditor").hidden, false);
  assert.equal(input.value, "12.5"); assert.equal(input.selectedText, true);
  input.value = "not a number"; input.emit("keydown", { key: "Enter" });
  assert.equal(input.getAttribute("aria-invalid"), "true"); assert.equal(placement.rotation, 12.5);
  input.value = "-45.25"; input.emit("keydown", { key: "Enter" });
  assert.equal(placement.rotation, -45.25); assert.equal(frame.rotation, 17);
  assert.equal(app.el("rotationEditor").hidden, true);
  app.undo(); assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, 12.5);
  app.redo(); assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, -45.25);
  open(); input.value = "90"; input.emit("keydown", { key: "Escape" });
  assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, -45.25);
  open(); input.value = "0";
  app.document.emit("pointerdown", { target: app.document.body });
  assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, 0);
});

test("drag rotation accumulates clockwise turns, snaps with Shift and leaves parent unchanged", () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  app.enterImageEdit(placement);
  const handle = rotationTarget(placement.id), canvas = app.el("canvasArea");
  canvas.emit("pointerdown", { target: handle, clientX: 500, clientY: 380 });
  canvas.emit("pointermove", { target: handle, clientX: 520, clientY: 400 });
  assert.equal(placement.rotation, 90); assert.equal(frame.rotation, 0);
  assert.equal(app.el("rotationReadout").hidden, false);
  for (const [x, y] of [[500, 420], [480, 400], [500, 380]]) canvas.emit("pointermove", { target: handle, clientX: x, clientY: y });
  assert.equal(placement.rotation, 360);
  canvas.emit("pointermove", { target: handle, clientX: 515, clientY: 385, shiftKey: true });
  assert.equal(placement.rotation, 405);
  canvas.emit("pointerup", { target: handle, clientX: 515, clientY: 385 });
  assert.equal(app.el("rotationReadout").hidden, true);
  app.undo(); assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, 0);
  app.redo(); assert.equal(app.state.objects.find((o) => o.id === placement.id).rotation, 405);
});

test("frame rotation keeps child transforms and is reflected in preview and export", async () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  const childBefore = JSON.stringify(placement);
  app.selectCanvasObject(frame.id, false, true);
  const handle = rotationTarget(frame.id), canvas = app.el("canvasArea"), input = app.el("rotationAngleInput");
  canvas.emit("keydown", { target: handle, key: "Enter" });
  input.value = "-30"; input.emit("blur");
  assert.equal(frame.rotation, -30);
  assert.equal(JSON.stringify(placement), childBefore);
  await new Promise(setImmediate);
  const angles = [], create = app.document.createElement;
  app.document.createElement = (tag) => {
    const node = create(tag);
    if (tag === "canvas") node.getContext("2d").rotate = (angle) => angles.push(angle);
    return node;
  };
  await app.renderPreviewCanvas(frame, 94, 48);
  assert.ok(angles.some((angle) => Math.abs(angle + Math.PI / 6) < 1e-8));
  angles.length = 0;
  await app.renderExportBlob(frame);
  assert.ok(angles.some((angle) => Math.abs(angle + Math.PI / 6) < 1e-8));
});

test("an independently exported rotated image uses its full rotated bounds", async () => {
  const app = editor();
  const { placement } = fixture(app);
  placement.rotation = 90;
  let dimensions;
  const create = app.document.createElement;
  app.document.createElement = (tag) => {
    const node = create(tag);
    if (tag === "canvas") node.toBlob = (callback, type) => {
      dimensions = [node.width, node.height]; callback(new Blob(["pixels"], { type }));
    };
    return node;
  };
  await app.renderExportBlob(placement);
  assert.deepEqual(dimensions, [100, 200]);
});

test("all export scopes work independently with individual files and ZIP, and preferences round-trip", async () => {
  const app = editor();
  const { frame, placement } = fixture(app);
  const second = core.normalizeObject({ id: "second", type: "frame", name: frame.name, width: 80, height: 40 });
  const photo = core.normalizeObject({ id: "second-photo", type: "image", name: "photo", imageId: "asset", parentId: second.id, width: 80, height: 40 });
  app.state.objects.push(second, photo);
  app.selectCanvasObject(placement.id, false, true);
  let downloads = [];
  app.setDownload((blob, name) => downloads.push({ blob, name }));
  for (const mode of ["selection", "layers", "all"]) {
    const expected = mode === "all" ? 2 : 1;
    app.setPackaging("individual"); downloads = [];
    await app.exportByMode(mode);
    assert.equal(downloads.length, expected, mode + " individual");
    assert.equal(new Set(downloads.map((entry) => entry.name.toLowerCase())).size, expected);
    app.setPackaging("zip"); downloads = [];
    await app.exportByMode(mode);
    assert.equal(downloads.length, 1, mode + " zip");
    const bytes = Buffer.from(await downloads[0].blob.arrayBuffer());
    assert.equal(bytes.readUInt32LE(0), 0x04034b50);
    assert.equal(bytes.readUInt16LE(bytes.length - 12), expected);
    assert.match(downloads[0].name, /\.zip$/);
  }
  app.setExportMode("layers");
  let saved;
  app.setDownload((blob) => { saved = blob; });
  await app.saveProjectInfo();
  const data = JSON.parse(await saved.text());
  assert.equal(data.packaging, "zip"); assert.equal(data.exportMode, "layers");
  app.setPackaging("individual"); await app.loadProjectFile(saved);
  assert.equal(app.state.packaging, "zip"); assert.equal(app.state.exportMode, "layers");
  assert.equal(app.el("packageZip").getAttribute("aria-pressed"), "true");
  delete data.packaging; await app.loadProjectFile(new Blob([JSON.stringify(data)]));
  assert.equal(app.state.packaging, "individual");
  assert.equal(app.state.exportMode, "layers");
});
