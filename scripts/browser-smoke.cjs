// Optional Chromium smoke test. Set MI4ME_CHROMIUM to the browser executable.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const http = require("node:http");
const { spawn } = require("node:child_process");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "../src");
const executable = process.env.MI4ME_CHROMIUM ||
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "mi4me-smoke-"));
let browser, socket, server;
const allowed = new Set(["/index.html", "/app.js", "/scene-core.js", "/preferences.js", "/export-destination.js", "/theme.js", "/theme.css", "/styles.css", "/assets/default-watermark.jpg"]);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg" };
async function until(fn, label) {
  let lastError;
  for (let i = 0; i < 150; i++) {
    try { const value = await fn(); if (value) return value; } catch (error) { lastError = error; }
    await delay(100);
  }
  throw Error("Timed out: " + label + (lastError ? " (" + lastError.message + ")" : ""));
}
async function launch() {
  const portFile = path.join(profile, "DevToolsActivePort");
  if (fs.existsSync(portFile)) fs.unlinkSync(portFile);
  browser = spawn(executable, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--window-size=1400,900",
    "--disable-background-networking", "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"],
  { windowsHide: true, stdio: "ignore" });
  const port = await until(() => fs.existsSync(portFile) && fs.readFileSync(portFile, "utf8").split(/\r?\n/)[0], "browser startup");
  const target = await until(async () => (await (await fetch("http://127.0.0.1:" + port + "/json/list")).json()).find((t) => t.type === "page"), "page target");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0;
  const requests = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data), request = requests.get(message.id);
    if (!request) return;
    requests.delete(message.id);
    if (message.error) request.reject(Error(message.error.message)); else request.resolve(message.result);
  };
  return function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence; requests.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params }));
    });
  };
}
async function evaluate(send, expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
async function close(send) {
  const exited = new Promise((resolve) => browser.once("exit", resolve));
  try { socket.send(JSON.stringify({ id: 999999, method: "Browser.close" })); } catch (_) { browser.kill(); }
  await Promise.race([exited, delay(5000).then(() => { if (browser.exitCode === null) browser.kill(); })]);
  socket.close(); browser = null;
}
async function main() {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost").pathname;
    const file = url === "/" ? "/index.html" : url;
    if (!allowed.has(file)) { res.writeHead(404).end(); return; }
    const filename = path.join(root, file.slice(1));
    res.writeHead(200, { "Content-Type": types[path.extname(filename)] });
    fs.createReadStream(filename).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = "http://127.0.0.1:" + server.address().port + "/";
  let send = await launch();
  await send("Page.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    window.__folderFiles = new Map();
    window.showDirectoryPicker = async () => ({
      name: 'Test exports', async queryPermission() { return 'granted'; },
      async requestPermission() { return 'granted'; },
      async getFileHandle(name, options) {
        if (!options && !window.__folderFiles.has(name)) throw new DOMException('Missing', 'NotFoundError');
        return { async createWritable() { return {
          async write(blob) { window.__folderFiles.set(name, blob.size); },
          async close() {}, async abort() {}
        }; } };
      }
    });` });
  await send("Page.navigate", { url });
  await until(() => evaluate(send, "document.readyState === 'complete' && document.getElementById('autoFrameWidth')?.value === '700'"), "factory settings");
  await delay(500);
  const initial = await evaluate(send, "({height: document.getElementById('autoFrameHeight').value, ratio: document.getElementById('autoFrameRatio').value, watermark: document.getElementById('watermarkToggle').getAttribute('aria-checked')})");
  assert.deepEqual(initial, { height: "525", ratio: "4:3", watermark: "false" });
  const defaults = await evaluate(send, `(() => ({
    name: document.getElementById('projectName').value,
    layers: Array.from(document.querySelectorAll('.layer-item'), row => row.querySelector('.layer-name').textContent),
    selected: document.querySelector('.layer-item.selected')?.dataset.kind,
    empty: !!document.getElementById('emptyState')
  }))()`);
  assert.deepEqual(defaults, { name: "프로젝트", layers: ["AUTO LAYER", "LAYER"], selected: "auto-frame", empty: true });
  const menuIcon = await evaluate(send, `(() => {
    const button = document.getElementById('settingsMenuButton');
    const icon = button.querySelector('svg'), b = button.getBoundingClientRect(), i = icon.getBoundingClientRect();
    return { buttonWidth: b.width, iconWidth: i.width,
      centered: Math.abs(i.left + i.width / 2 - b.left - b.width / 2) < 1 &&
        Math.abs(i.top + i.height / 2 - b.top - b.height / 2) < 1 };
  })()`);
  assert.deepEqual(menuIcon, { buttonWidth: 34, iconWidth: 22, centered: true });
  const popover = await evaluate(send, `(() => {
    const button = document.getElementById('settingsMenuButton'), panel = document.getElementById('settingsPopover');
    button.click();
    const a = button.getBoundingClientRect(), p = panel.getBoundingClientRect();
    const result = { open: !panel.hidden, aligned: Math.abs(a.right - p.right) < 2,
      within: p.left >= 0 && p.right <= innerWidth && p.bottom <= innerHeight,
      order: document.getElementById('chooseExportFolder').getBoundingClientRect().top <
        document.getElementById('exportDestinationName').getBoundingClientRect().top,
      name: document.getElementById('exportDestinationName').textContent };
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    result.closed = panel.hidden;
    button.click(); document.querySelector('.brand-mark').click();
    result.outside = panel.hidden;
    return result;
  })()`);
  assert.deepEqual(popover, { open: true, aligned: true, within: true, order: true, name: "로컬 저장", closed: true, outside: true });
  const themes = await evaluate(send, `(() => {
    document.getElementById('settingsMenuButton').click();
    const swatches = Array.from(document.querySelectorAll('[data-accent-color]'));
    const select = document.getElementById('appearanceSelect'), root = document.documentElement;
    const setMode = value => { select.value = value; select.dispatchEvent(new Event('change', { bubbles: true })); };
    const results = [];
    for (const swatch of swatches) {
      swatch.click(); setMode('light');
      const light = getComputedStyle(document.getElementById('canvasArea')).backgroundColor;
      const lightTool = getComputedStyle(document.querySelector('.tool-main.active')).backgroundColor;
      setMode('dark');
      const dark = getComputedStyle(document.getElementById('canvasArea')).backgroundColor;
      const darkTool = getComputedStyle(document.querySelector('.tool-main.active')).backgroundColor;
      results.push({ color: root.dataset.accent, dark: root.dataset.appearance, light, darkCanvas: dark, lightTool, darkTool,
        selected: swatch.getAttribute('aria-pressed'), mode: select.value });
    }
    swatches[0].click(); setMode('system'); return results;
  })()`);
  assert.deepEqual(themes.map(t => t.color), ["#238965", "#6F6184", "#F1A386", "#FFD793", "#7DD1F3"]);
  assert.ok(themes.every(t => t.dark === "dark" && t.mode === "dark" && t.selected === "true" &&
    t.light !== t.darkCanvas && t.lightTool !== "rgba(0, 0, 0, 0)" && t.darkTool !== "rgba(0, 0, 0, 0)"));
  assert.equal(new Set(themes.map(t => t.lightTool)).size, 5);
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] });
  await until(() => evaluate(send, "document.documentElement.dataset.appearance === 'dark'"), "system dark mode");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
  await until(() => evaluate(send, "document.documentElement.dataset.appearance === 'light'"), "system light mode");
  await evaluate(send, `(() => {
    const select = document.getElementById('appearanceSelect'); select.value = 'light';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('settingsMenuButton').click();
  })()`);
  const toolbar = await evaluate(send, `(() => {
    document.getElementById('shapeToolButton').click();
    const canvas = document.getElementById('canvasArea');
    const batch = document.querySelector('.batch-panel');
    const bounds = el => {
      const r = el.getBoundingClientRect();
      return [r.left, r.top, r.width, r.height];
    };
    const batchBefore = bounds(batch);
    const height = canvas.getBoundingClientRect().height;
    document.getElementById('collapseToolbar').click();
    const tab = document.getElementById('restoreToolbar'), tabRect = tab.getBoundingClientRect();
    const face = tab.querySelector('span').getBoundingClientRect(), arrow = tab.querySelector('svg').getBoundingClientRect();
    const batchRect = batch.getBoundingClientRect();
    const collapsed = { gained: canvas.getBoundingClientRect().height > height,
      tool: document.getElementById('shapeToolButton').classList.contains('active'),
      restore: !document.getElementById('toolbarRestore').hidden,
      batchStable: JSON.stringify(bounds(batch)) === JSON.stringify(batchBefore),
      centered: Math.abs((tabRect.left + tabRect.width / 2) - (batchRect.left + batchRect.width / 2)) < 1,
      above: Math.abs(tabRect.bottom - batchRect.top) < 2,
      arrowCentered: Math.abs(arrow.left + arrow.width / 2 - face.left - face.width / 2) < 1 &&
        Math.abs(arrow.top + arrow.height / 2 - face.top - face.height / 2) < 1,
      noTooltip: !tab.hasAttribute('title'), accessible: !!tab.getAttribute('aria-label'),
      rows: getComputedStyle(document.querySelector('.workspace-grid')).gridTemplateRows.split(' ').length };
    tab.click();
    collapsed.restored = document.querySelector('.tool-dock').hidden === false;
    collapsed.batchRestored = JSON.stringify(bounds(batch)) === JSON.stringify(batchBefore);
    document.getElementById('selectToolButton').click();
    return collapsed;
  })()`);
  assert.deepEqual(toolbar, { gained: true, tool: true, restore: true, batchStable: true, centered: true,
    above: true, arrowCentered: true, noTooltip: true, accessible: true, rows: 2, restored: true, batchRestored: true });
  await evaluate(send, `(async () => {
    const field = document.getElementById('autoFrameWidth');
    field.value = '800'; field.dispatchEvent(new Event('input', { bubbles: true }));
    const format = document.getElementById('formatSelect');
    format.value = 'image/webp'; format.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('watermarkType').value = 'image';
    document.getElementById('watermarkType').dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('watermarkToggle').click();
    const canvas = document.createElement('canvas'); canvas.width = 20; canvas.height = 10;
    const blob = await new Promise(resolve => canvas.toBlob(resolve));
    const transfer = new DataTransfer(); transfer.items.add(new File([blob], 'work.png', {type:'image/png'}));
    document.dispatchEvent(new ClipboardEvent('paste', { clipboardData: transfer, bubbles: true, cancelable: true }));
  })()`);
  await until(() => evaluate(send, "document.querySelectorAll('.canvas-image-item').length > 0"), "pasted image");
  const artworkInvariant = await evaluate(send, `(() => {
    const item = document.querySelector('.canvas-image-item'), img = item.querySelector('img');
    const frame = document.querySelector('.board-frame');
    const appearance = document.getElementById('appearanceSelect');
    const swatches = Array.from(document.querySelectorAll('[data-accent-color]'));
    const snapshot = () => JSON.stringify({ src: img.src, imageStyle: img.getAttribute('style'),
      filter: getComputedStyle(img).filter, objectStyle: item.getAttribute('style'),
      pixels: item.querySelector('.image-pixel-stack').getAttribute('style'),
      frameStyle: frame.getAttribute('style'), frameBackground: getComputedStyle(frame).backgroundColor,
      adjustments: Array.from(document.querySelectorAll('.adjustment-number'), input => input.value) });
    const before = snapshot();
    swatches[4].click(); appearance.value = 'dark';
    appearance.dispatchEvent(new Event('change', { bubbles: true }));
    swatches[2].click(); appearance.value = 'light';
    appearance.dispatchEvent(new Event('change', { bubbles: true }));
    const unchanged = before === snapshot();
    swatches[0].click();
    return unchanged;
  })()`);
  assert.equal(artworkInvariant, true, "Theme switching must leave canvas image and frame data unchanged");
  const editingState = await evaluate(send, `(() => {
    document.querySelector('[data-kind="frame"]').click();
    const selection = () => Array.from(document.querySelectorAll('.layer-item.selected'), row => row.dataset.objectId).join(',');
    const world = document.getElementById('boardWorld');
    const batch = document.querySelector('.batch-panel'), strip = document.getElementById('batchStrip');
    const position = el => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; };
    const before = { selection: selection(), world: position(world), batch: position(batch), strip: position(strip),
      zoom: document.getElementById('zoomValue').value };
    document.getElementById('collapseToolbar').click();
    const after = { selection: selection(), world: position(world), batch: position(batch), strip: position(strip),
      zoom: document.getElementById('zoomValue').value };
    document.getElementById('restoreToolbar').click();
    return { selected: !!before.selection, sameSelection: before.selection === after.selection,
      sameWorld: before.world.every((v, i) => Math.abs(v - after.world[i]) < 1),
      sameBatch: JSON.stringify(before.batch) === JSON.stringify(after.batch),
      sameStrip: JSON.stringify(before.strip) === JSON.stringify(after.strip), sameZoom: before.zoom === after.zoom };
  })()`);
  assert.deepEqual(editingState, { selected: true, sameSelection: true, sameWorld: true, sameBatch: true, sameStrip: true, sameZoom: true });
  await evaluate(send, `(() => {
    document.getElementById('settingsMenuButton').click();
    document.getElementById('chooseExportFolder').click();
  })()`);
  await until(() => evaluate(send, "document.getElementById('exportDestinationName').textContent === 'Test exports'"), "folder selection");
  await evaluate(send, `(() => {
    document.getElementById('resetExportFolder').click();
    const reset = document.getElementById('exportDestinationName').textContent === '로컬 저장';
    document.getElementById('chooseExportFolder').click();
    document.getElementById('settingsMenuButton').click();
    return reset;
  })()`).then((reset) => assert.equal(reset, true));
  await until(() => evaluate(send, "document.getElementById('exportDestinationName').textContent === 'Test exports'"), "folder reselection");
  await evaluate(send, "document.getElementById('exportButton').click()");
  await until(() => evaluate(send, "window.__folderFiles.size === 1 && Array.from(window.__folderFiles.values())[0] > 0"), "folder export");
  await evaluate(send, `(() => {
    document.getElementById('settingsMenuButton').click();
    document.getElementById('resetExportFolder').click();
    document.getElementById('settingsMenuButton').click();
  })()`);
  const autoControls = await evaluate(send, `(() => {
    const auto = () => document.querySelector('[data-kind="auto-frame"]');
    const toggle = key => auto().querySelector('[data-layer-toggle="' + key + '"]').click();
    const child = () => document.querySelector('[data-kind="image"]');
    const childToggle = key => child().querySelector('[data-layer-toggle="' + key + '"]').click();
    const count = () => document.querySelectorAll('.canvas-image-item').length;
    toggle('visible'); const hidden = count();
    toggle('visible'); const visible = count();
    toggle('locked'); const locked = auto().querySelector('[data-layer-toggle="locked"]').getAttribute('aria-pressed');
    auto().click(); const disabled = document.getElementById('autoFrameWidth').disabled;
    toggle('locked');
    childToggle('locked'); childToggle('visible');
    toggle('locked'); toggle('visible'); toggle('visible'); toggle('locked');
    const childStates = [child().querySelector('[data-layer-toggle="locked"]').getAttribute('aria-pressed'),
      child().querySelector('[data-layer-toggle="visible"]').getAttribute('aria-pressed')];
    childToggle('visible'); childToggle('locked');
    document.getElementById('collapseToolbar').click();
    return { hidden, visible, locked, disabled, childStates };
  })()`);
  assert.deepEqual(autoControls, { hidden: 0, visible: 1, locked: "true", disabled: true, childStates: ["true", "false"] });
  await until(() => evaluate(send, "JSON.parse(localStorage.getItem('mi4me.preferences.v1') || '{}').toolbarCollapsed === true"), "collapsed toolbar saved");
  await until(() => evaluate(send, "JSON.parse(localStorage.getItem('mi4me.preferences.v1') || '{}').autoFrame?.defaultWidth === 800"), "automatic save");
  const stored = await evaluate(send, "localStorage.getItem('mi4me.preferences.v1')");
  assert.equal(stored.includes("base64"), false);
  await close(send);
  send = await launch();
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await send("Page.navigate", { url });
  await until(() => evaluate(send, "document.readyState === 'complete' && document.getElementById('autoFrameWidth')?.value === '800'"), "restored browser settings");
  assert.equal(await evaluate(send, "!document.getElementById('toolbarRestore').hidden"), true);
  await evaluate(send, `(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'r', bubbles: true }));
    const active = document.getElementById('shapeToolButton').classList.contains('active');
    document.getElementById('restoreToolbar').click();
    document.getElementById('selectToolButton').click();
    return active;
  })()`).then((active) => assert.equal(active, true));
  const restored = await evaluate(send, "({format: document.getElementById('formatSelect').value, watermark: document.getElementById('watermarkToggle').getAttribute('aria-checked'), images: document.querySelectorAll('.canvas-image-item').length, logo: document.getElementById('watermarkPreview').innerHTML.includes('default-watermark.jpg')})");
  assert.deepEqual(restored, { format: "image/webp", watermark: "true", images: 0, logo: true });
  await evaluate(send, `(async () => {
    const canvas = document.createElement('canvas'); canvas.width = 30; canvas.height = 20;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = 'red'; ctx.fillRect(0, 0, 30, 20);
    const blob = await new Promise(resolve => canvas.toBlob(resolve));
    const transfer = new DataTransfer(); transfer.items.add(new File([blob], 'custom.png', {type:'image/png'}));
    const input = document.getElementById('watermarkLogoInput');
    input.files = transfer.files; input.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await until(() => evaluate(send, "JSON.parse(localStorage.getItem('mi4me.preferences.v1') || '{}').watermark?.logo?.assetId?.startsWith('custom-')"), "custom logo saved");
  const custom = await evaluate(send, "localStorage.getItem('mi4me.preferences.v1')");
  assert.equal(custom.includes("base64"), false);
  await send("Page.reload");
  await until(() => evaluate(send, "document.getElementById('watermarkPreview')?.innerHTML.includes('blob:') && document.getElementById('watermarkLogoName').textContent === 'custom.png'"), "custom logo restored");
  const created = await evaluate(send, `(() => {
    document.getElementById('addImageButton').click();
    const row = document.querySelector('[data-kind="workspace-layer"]');
    return { name: row.querySelector('.layer-name').textContent, frames: document.querySelectorAll('.board-frame').length };
  })()`);
  assert.deepEqual(created, { name: "Layer 1", frames: 0 });
  await evaluate(send, `(async () => {
    document.activeElement.blur();
    const canvas = document.createElement('canvas'); canvas.width = 24; canvas.height = 12;
    const blob = await new Promise(resolve => canvas.toBlob(resolve));
    const transfer = new DataTransfer(); transfer.items.add(new File([blob], 'workspace.png', {type:'image/png'}));
    document.dispatchEvent(new ClipboardEvent('paste', { clipboardData: transfer, bubbles: true, cancelable: true }));
  })()`);
  await until(() => evaluate(send, "document.querySelectorAll('[data-kind=workspace-layer] ~ [data-kind=image]').length > 0"), "workspace image");
  const renamed = await evaluate(send, `(() => {
    const row = document.querySelector('[data-kind="workspace-layer"]');
    row.click(); row.querySelector('.layer-name').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    const input = row.querySelector('.layer-name-input'); input.value = 'Render set';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    return { name: document.querySelector('[data-kind="workspace-layer"] .layer-name').textContent,
      count: document.getElementById('batchCount').textContent, frames: document.querySelectorAll('.board-frame').length };
  })()`);
  assert.deepEqual(renamed, { name: "Render set", count: "1", frames: 0 });
  const moved = await evaluate(send, `(() => {
    function drag(row) {
      const transfer = new DataTransfer();
      row.dispatchEvent(new DragEvent('dragstart', { bubbles: true, cancelable: true, dataTransfer: transfer }));
      return transfer;
    }
    function drop(target, transfer) {
      const rect = target.getBoundingClientRect();
      const options = { bubbles: true, cancelable: true, dataTransfer: transfer, clientY: rect.top + rect.height / 2 };
      target.dispatchEvent(new DragEvent('dragover', options));
      target.dispatchEvent(new DragEvent('drop', options));
    }
    drop(document.getElementById('workspaceRootDrop'), drag(document.querySelector('[data-kind="image"]')));
    const rootDepth = document.querySelector('[data-kind="image"]').classList.contains('child-layer');
    drop(document.querySelector('[data-kind="workspace-layer"]'), drag(document.querySelector('[data-kind="image"]')));
    const childDepth = document.querySelector('[data-kind="image"]').classList.contains('child-layer');
    document.querySelector('[data-kind="workspace-layer"]').click();
    return { rootDepth, childDepth, count: document.getElementById('batchCount').textContent };
  })()`);
  assert.deepEqual(moved, { rootDepth: false, childDepth: true, count: "1" });
  const blurRename = await evaluate(send, `(() => {
    const row = document.querySelector('[data-kind="workspace-layer"]');
    row.querySelector('.layer-name').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    const input = row.querySelector('.layer-name-input'); input.value = 'Final set'; input.blur();
    return document.querySelector('[data-kind="workspace-layer"] .layer-name').textContent;
  })()`);
  assert.equal(blurRename, "Final set");
  const deletion = await evaluate(send, `(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true }));
    const removed = document.querySelectorAll('[data-kind=workspace-layer]').length;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true }));
    return { removed, restored: document.querySelectorAll('[data-kind=workspace-layer]').length,
      images: document.querySelectorAll('.canvas-image-item').length };
  })()`);
  assert.deepEqual(deletion, { removed: 1, restored: 2, images: 1 });
  await close(send);
  console.log("Chromium smoke test passed, including settings, workspace layers and undo.");
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => {
  if (browser) browser.kill();
  if (server) server.close();
  if (path.dirname(profile) === path.resolve(os.tmpdir()) && path.basename(profile).startsWith("mi4me-smoke-")) {
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (_) {}
  }
});
