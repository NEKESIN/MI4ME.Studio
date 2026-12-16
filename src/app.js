(() => {
  "use strict";

  const appScriptUrl = document.currentScript && document.currentScript.src || (document.baseURI ? new URL("app.js", document.baseURI).href : "app.js");

  const icons = {
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5"/><path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h12l3 3v13H4V5a1 1 0 0 1 1-1Z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg>',
    redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8 3 3 6-6"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v4a2 2 0 0 0 2 2h14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3v18M4 6h5v12H4zM15 6h5v12h-5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/><path d="M12 14v3"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.4-2"/><path d="M12 14v3"/></svg>',
    dimensions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v3m4-3v2m4-2v3M4 10h3m-3 4h2m-2 4h3"/></svg>',
    adjust: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
    format: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 14h8m-8 3h6"/></svg>',
    local: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 21h8M12 19v2M7 9h.01M10 9h7"/></svg>',
    environment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="6" r="2.5"/><path d="m3 19 6-7 4 4 2-2 6 5H3Z"/><path d="M4 5h6M7 2v6"/></svg>',
    pointer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 19 11l-7 1-4 7L5 3Z"/></svg>',
    lasso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7c2-3 10-4 14-1 4 3 0 8-5 10-4 2-9 1-10-2-.6-2 1-3 2-2 1 1 0 2-1 2"/></svg>',
    frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v18M17 3v18M3 7h18M3 17h18"/></svg>',
    rect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4.5" y="4.5" width="15" height="15" rx="2"/></svg>',
    ellipse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/></svg>',
    line: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 19 19 5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M9 5h10v10"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4.2-1 10.5-10.5a2.5 2.5 0 0 0-3.5-3.5L4.7 15.5 4 20Z"/><path d="m13.5 7 3.5 3.5"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 5h16M12 5v15M8 20h8"/></svg>',
    media: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m5 17 5-4 3 2 3-3 4 5"/></svg>'
  };
  Object.assign(icons, {
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m5 17 5-5 3 3 3-4 4 5"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    autoFrame: '<svg viewBox="0 0 32 30" fill="none" stroke="none"><rect x="0" y="0" width="32" height="30" rx="4" fill="#333A4D"/><text x="16" y="19.1" fill="#FFFFFF" stroke="none" text-anchor="middle" font-family="Inter, Pretendard, Noto Sans KR, Malgun Gothic, sans-serif" font-size="11" font-weight="700">AF</text></svg>',
    watermark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12c0-2 2-3 2-6a2 2 0 1 1 4 0c0 3 2 4 2 6l2 2v2H6v-2zM5 19h14"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18M10.5 5.1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.2 6.7A18 18 0 0 0 2 12s3.5 7 10 7a11 11 0 0 0 4.3-.9M10 10a3 3 0 0 0 4 4"/></svg>'
  });
  icons["workspace-layer"] = icons.folder;
  const $ = (id) => document.getElementById(id);
  const setIcon = (id, name) => { const el = $(id); if (el) el.innerHTML = icons[name] || ""; };
  setIcon("saveIcon","save"); setIcon("importIcon","upload"); setIcon("exportIcon","download");
  setIcon("exportChevronIcon","chevronDown");
  setIcon("undoButton","undo"); setIcon("redoButton","redo"); setIcon("searchIcon","search");
  setIcon("dimensionsIcon","dimensions"); setIcon("adjustIcon","adjust"); setIcon("exportSettingsIcon","format");
  setIcon("autoExportSettingsIcon","format"); setIcon("workspaceExportSettingsIcon","format"); setIcon("addImageButton","add");
  setIcon("individualIcon","image"); setIcon("folderIcon","folder");
  setIcon("watermarkIcon","watermark");
  setIcon("dropLargeIcon","upload");
  setIcon("selectToolIcon","pointer"); setIcon("frameToolIcon","frame"); setIcon("shapeToolIcon","rect");
  setIcon("penToolIcon","pen"); setIcon("textToolIcon","text"); setIcon("propertiesEmptyIcon","dimensions");

  const AUTO_FRAME_ID = "mi4me-auto-frame";
  const initialPreferences = MI4MEPreferences.defaults();
  const state = {
    images: [],
    selectedIds: [],
    activeId: null,
    compare: false,
    zoom: 50,
    objects: [],
    selectedObjectIds: [],
    activeTool: "select",
    editMode: "select",
    deepSelectionId: null,
    imageEditId: null,
    cropFrameId: null,
    cropImageObjectId: null,
    activeLocalAdjustmentId: null,
    smartSelection: initialPreferences.smartSelection,
    canvasZoom: 0.4,
    pan: { x: 0, y: 0 },
    spaceDown: false,
    autoFrame: Object.assign({ id: AUTO_FRAME_ID, layoutOrigin: null }, initialPreferences.autoFrame),
    lastFramePreset: { name: "슬라이드 16:9", width: 1920, height: 1080 },
    locked: true,
    history: [],
    future: [],
    exporting: false,
    exportMode: initialPreferences.exportMode,
    packaging: initialPreferences.packaging,
    toolbarCollapsed: initialPreferences.toolbarCollapsed,
    accentColor: initialPreferences.accentColor,
    appearanceMode: initialPreferences.appearanceMode,
    exportDestination: null,
    search: "",
    output: initialPreferences.output,
    watermark: initialPreferences.watermark,
    collapsedLayers: new Set()
  };
  let toastTimer = 0;
  let dragCounter = 0;
  let canvasGesture = null;
  let smartSelectionWorker = null, smartSelectionRequest = 0, activeSmartSelectionTask = null;
  let smartSelectionNotice = "";
  let lassoSessionAdjustmentIds = new Set();
  let lastImageClick = null;
  let lastRotationClick = null, rotationEditId = null, suppressRotationDoubleClickUntil = 0;
  let resizeSnap = null;
  let layerDrag = null;
  let layerHoverTimer = 0;
  let layerHoverId = null;
  let batchPreviewKey = "", batchPreviewLayout = "", batchPreviewRevision = 0;
  let historyTransaction = null;
  const previewImageCache = new Map();
  const localMaskCanvasCache = new WeakMap();
  let watermarkRevision = 0, watermarkMeasureContext = null, watermarkLogoCache = null, watermarkDisplayCache = null;
  let preferencesReady = false, preferencesTimer = 0, preferencesQueue = Promise.resolve();
  let savedPreferencesJson = null, pendingPreferencesJson = null, savedLogoData = null;
  const systemAppearance = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const exportDestination = MI4MEExportDestination.create({
    pick: typeof window.showDirectoryPicker === "function" ? function (options) { return window.showDirectoryPicker(options); } : null,
    database: typeof indexedDB !== "undefined" ? indexedDB : null,
    id: id,
    changed: function () {
      state.exportDestination = exportDestination.preference;
      renderExportDestination();
      schedulePreferencesSave();
    }
  });

  function id() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "mi4me-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function measureWatermarkText(text, font, size) {
    if (!watermarkMeasureContext) watermarkMeasureContext = document.createElement("canvas").getContext("2d");
    const ctx = watermarkMeasureContext;
    if (!ctx || !ctx.measureText) return null;
    ctx.font = font;
    const m = ctx.measureText(text);
    return { width: m.width, ascent: m.actualBoundingBoxAscent || size * .8, descent: Number.isFinite(m.actualBoundingBoxDescent) ? m.actualBoundingBoxDescent : size * .2 };
  }
  function watermarkDisplayUrl(logo) {
    if (!logo.dataUrl) return MI4MECore.watermarkLogoSource(logo) || "";
    if (watermarkDisplayCache && watermarkDisplayCache.source === logo.dataUrl) return watermarkDisplayCache.url;
    if (watermarkDisplayCache) { URL.revokeObjectURL(watermarkDisplayCache.url); watermarkDisplayCache = null; }
    if (typeof atob !== "function" || typeof URL.createObjectURL !== "function") return logo.dataUrl;
    try {
      const comma = logo.dataUrl.indexOf(","), header = logo.dataUrl.slice(5, comma), binary = atob(logo.dataUrl.slice(comma + 1));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: header.split(";")[0] }));
      watermarkDisplayCache = { source: logo.dataUrl, url: url };
      return url;
    } catch (_) { return logo.dataUrl; }
  }
  function watermarkSvg(settings, width, height) {
    const layout = MI4MECore.watermarkLayout(settings, width, height, measureWatermarkText);
    if (!layout) return "";
    const content = layout.type === "image" ? '<image href="' + escapeHtml(watermarkDisplayUrl(layout.logo)) + '" x="' + layout.x + '" y="' + layout.y + '" width="' + layout.width + '" height="' + layout.height + '" preserveAspectRatio="xMidYMid meet"/>' :
      '<text x="' + layout.x + '" y="' + layout.baseline + '" font-family="' + escapeHtml(layout.fontFamily) + '" font-weight="' + layout.fontWeight + '" font-size="' + layout.fontSize + '" fill="' + layout.color + '">' + escapeHtml(layout.text) + '</text>';
    return '<svg class="watermark-overlay" aria-hidden="true" viewBox="0 0 ' + width + ' ' + height + '" preserveAspectRatio="none"><g opacity="' + layout.opacity + '">' + content + '</g></svg>';
  }
  function workspaceWatermark(item) {
    return state.watermark.enabled && MI4MECore.workspaceWatermarkTarget(state.objects, item) ? watermarkSvg(state.watermark, item.width, item.height) : "";
  }
  function loadWatermarkLogo(logo) {
    if (!logo) return Promise.resolve(null);
    const source = MI4MECore.watermarkLogoSource(logo);
    if (!source) return Promise.reject(new Error("워터마크 로고를 불러오지 못했어요."));
    if (watermarkLogoCache && watermarkLogoCache.url === source) return watermarkLogoCache.promise;
    const promise = new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = function () { reject(new Error("워터마크 이미지를 열지 못했어요.")); };
      image.src = source;
    });
    watermarkLogoCache = { url: source, promise: promise };
    promise.catch(function () { if (watermarkLogoCache && watermarkLogoCache.promise === promise) watermarkLogoCache = null; });
    return promise;
  }
  async function drawWatermark(ctx, width, height, settings, objectOpacity) {
    const layout = MI4MECore.watermarkLayout(settings || state.watermark, width, height, measureWatermarkText);
    if (!layout) return;
    const logo = layout.type === "image" ? await loadWatermarkLogo(layout.logo) : null;
    ctx.save();
    ctx.globalAlpha *= layout.opacity * (Number.isFinite(Number(objectOpacity)) ? Math.max(0, Math.min(1, Number(objectOpacity))) : 1);
    if (logo) ctx.drawImage(logo, layout.x, layout.y, layout.width, layout.height);
    else { ctx.font = layout.font; ctx.fillStyle = layout.color; ctx.textBaseline = "alphabetic"; ctx.fillText(layout.text, layout.x, layout.baseline); }
    ctx.restore();
  }
  function watermarkStore(mode, value, key) {
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    return new Promise(function (resolve, reject) {
      const request = indexedDB.open("mi4me-settings", 1);
      request.onblocked = function () { reject(new Error("브라우저 저장소가 사용 중이에요.")); };
      request.onupgradeneeded = function () { request.result.createObjectStore("settings"); };
      request.onerror = function () { reject(request.error); };
      request.onsuccess = function () {
        const db = request.result;
        const transaction = db.transaction("settings", mode === "save" ? "readwrite" : "readonly");
        const store = transaction.objectStore("settings");
        const operation = mode === "save" ? store.put(value, key || "watermark") : store.get(key || "watermark");
        transaction.oncomplete = function () { db.close(); resolve(mode === "save" ? true : operation.result || null); };
        transaction.onerror = transaction.onabort = function () { db.close(); reject(transaction.error || operation.error); };
      };
    });
  }
  function syncWatermarkPanel() {
    const w = state.watermark;
    $("watermarkToggle").setAttribute("aria-checked", String(w.enabled));
    $("watermarkToggle").setAttribute("aria-label", w.enabled ? "워터마크 끄기" : "워터마크 켜기");
    $("watermarkType").value = w.type; $("watermarkText").value = w.text;
    $("watermarkFont").value = w.fontFamily; $("watermarkWeight").value = w.fontWeight; $("watermarkColor").value = w.color;
    $("watermarkTextFields").hidden = w.type !== "text"; $("watermarkImageFields").hidden = w.type !== "image";
    $("watermarkSize").value = w.type === "image" ? w.logoSize : w.textSize;
    $("watermarkOpacity").value = w.opacity; $("watermarkMargin").value = w.margin;
    $("watermarkLogoName").textContent = w.logo ? w.logo.name : "선택된 로고 없음";
    $("watermarkLogoRemove").disabled = !w.logo;
    $("watermarkPanel").querySelectorAll("[data-watermark-position]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.watermarkPosition) === w.position));
    });
    const preview = Object.assign({}, w, { enabled: true });
    $("watermarkPreview").innerHTML = watermarkSvg(preview, 1920, 1080) || '<span>워터마크를 입력해 주세요</span>';
  }
  function refreshWatermark(sync) {
    watermarkRevision++;
    if (watermarkLogoCache && watermarkLogoCache.url !== MI4MECore.watermarkLogoSource(state.watermark.logo)) watermarkLogoCache = null;
    if (watermarkDisplayCache && (!state.watermark.logo || watermarkDisplayCache.source !== state.watermark.logo.dataUrl)) {
      URL.revokeObjectURL(watermarkDisplayCache.url); watermarkDisplayCache = null;
    }
    if (sync !== false) syncWatermarkPanel();
    else {
      const preview = Object.assign({}, state.watermark, { enabled: true });
      $("watermarkPreview").innerHTML = watermarkSvg(preview, 1920, 1080) || '<span>워터마크를 입력해 주세요</span>';
    }
    renderCanvasObjects();
    schedulePreferencesSave();
  }
  function showWatermarkPanel(open) {
    $("watermarkPanel").hidden = !open;
    $("watermarkSettingsButton").setAttribute("aria-expanded", String(open));
    if (open) syncWatermarkPanel();
  }
  function setWatermark(value) {
    state.watermark = portableWatermark(Object.assign({}, state.watermark, value));
    refreshWatermark();
  }
  async function importWatermarkLogo(file) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { showToast("PNG, JPG 또는 WebP 로고를 선택해 주세요."); return; }
    const request = ++watermarkLogoRequest;
    try {
      const dataUrl = await blobToDataUrl(file);
      const image = await loadWatermarkLogo({ dataUrl: dataUrl });
      if (request !== watermarkLogoRequest) return;
      setWatermark({ logo: { assetId: newLogoId(), dataUrl: dataUrl, width: image.naturalWidth, height: image.naturalHeight, name: file.name || "Logo" } });
    } catch (error) { showToast(error.message || "로고 이미지를 열지 못했어요."); }
  }
  let watermarkLogoRequest = 0;
  function wireWatermarkEvents() {
    $("watermarkSettingsButton").addEventListener("click", function () { showWatermarkPanel($("watermarkPanel").hidden); });
    $("watermarkClose").addEventListener("click", function () { showWatermarkPanel(false); $("watermarkSettingsButton").focus(); });
    $("watermarkToggle").addEventListener("click", function () {
      setWatermark({ enabled: !state.watermark.enabled });
      if (state.watermark.enabled && !MI4MECore.watermarkConfigured(state.watermark)) showWatermarkPanel(true);
    });
    const fields = { watermarkType: "type", watermarkText: "text", watermarkFont: "fontFamily", watermarkWeight: "fontWeight", watermarkColor: "color", watermarkSize: "size", watermarkOpacity: "opacity", watermarkMargin: "margin" };
    Object.keys(fields).forEach(function (id) {
      const field = $(id);
      const update = function (final) {
        const key = fields[id], raw = field.value;
        if (["size", "opacity", "margin"].includes(key) && (raw === "" || !Number.isFinite(Number(raw)))) { if (final) syncWatermarkPanel(); return; }
        const patch = {}; patch[key === "size" ? (state.watermark.type === "image" ? "logoSize" : "textSize") : key] = raw;
        state.watermark = MI4MECore.normalizeWatermark(Object.assign({}, state.watermark, patch));
        refreshWatermark(final || key === "type");
      };
      field.addEventListener("input", function () { update(false); });
      field.addEventListener("change", function () { update(true); });
    });
    $("watermarkPanel").querySelectorAll("[data-watermark-position]").forEach(function (button) {
      button.addEventListener("click", function () { setWatermark({ position: Number(button.dataset.watermarkPosition) }); });
    });
    $("watermarkLogoChoose").addEventListener("click", function () { $("watermarkLogoInput").click(); });
    $("watermarkLogoInput").addEventListener("change", function (event) { importWatermarkLogo(event.target.files[0]); event.target.value = ""; });
    $("watermarkLogoRemove").addEventListener("click", function () { watermarkLogoRequest++; watermarkLogoCache = null; setWatermark({ logo: null }); });
    document.addEventListener("click", function (event) { if (!event.target.closest("#watermarkControl")) showWatermarkPanel(false); });
    $("watermarkPanel").addEventListener("keydown", function (event) {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); showWatermarkPanel(false); $("watermarkSettingsButton").focus(); }
    });
  }
  function newLogoId() { return "custom-" + id().replace(/[^a-z0-9-]/gi, ""); }
  function portableWatermark(value) {
    const w = MI4MECore.normalizeWatermark(value);
    if (w.logo && w.logo.dataUrl && !w.logo.assetId) {
      return MI4MECore.normalizeWatermark(Object.assign({}, w, { logo: Object.assign({}, w.logo, { assetId: newLogoId() }) }));
    }
    return w;
  }
  function applyPreferences(value) {
    const p = MI4MEPreferences.merge(value);
    state.autoFrame = Object.assign({}, state.autoFrame, p.autoFrame, { id: AUTO_FRAME_ID });
    state.output = p.output; state.exportMode = p.exportMode; state.packaging = p.packaging;
    state.watermark = portableWatermark(p.watermark);
    state.toolbarCollapsed = p.toolbarCollapsed;
    state.smartSelection = p.smartSelection;
    if ($("smartSelectionToggle")) $("smartSelectionToggle").checked = state.smartSelection;
    state.accentColor = p.accentColor; state.appearanceMode = p.appearanceMode;
    applyTheme();
    renderToolbarState();
    return exportDestination.restore(p.exportDestination);
  }
  function applyTheme() {
    MI4METheme.apply(document.documentElement, state.accentColor, state.appearanceMode, !!(systemAppearance && systemAppearance.matches));
    document.querySelectorAll("[data-accent-color]").forEach(function (button) {
      button.style.setProperty("--swatch-color", button.dataset.accentColor);
      button.setAttribute("aria-pressed", String(button.dataset.accentColor === state.accentColor));
    });
    $("appearanceSelect").value = state.appearanceMode;
  }
  function setThemePreferences(color, mode) {
    if (color !== undefined) state.accentColor = MI4METheme.accent(color);
    if (mode !== undefined) state.appearanceMode = MI4METheme.appearance(mode);
    applyTheme(); schedulePreferencesSave();
  }
  function wireThemeSettings() {
    document.querySelectorAll("[data-accent-color]").forEach(function (button) {
      button.addEventListener("click", function () { setThemePreferences(button.dataset.accentColor); });
    });
    $("appearanceSelect").addEventListener("change", function (event) { setThemePreferences(undefined, event.target.value); });
    if (systemAppearance) {
      const changed = function () { if (state.appearanceMode === "system") applyTheme(); };
      if (systemAppearance.addEventListener) systemAppearance.addEventListener("change", changed);
      else if (systemAppearance.addListener) systemAppearance.addListener(changed);
    }
  }
  function renderExportDestination() {
    const granted = exportDestination.permission === "granted";
    $("exportDestinationName").textContent = granted && exportDestination.preference ? exportDestination.preference.name : "로컬 저장";
    $("authorizeExportFolder").hidden = !(exportDestination.handle && exportDestination.permission !== "granted");
  }
  function wireSettingsPopover() {
    setIcon("chooseFolderIcon", "folder");
    const button = $("settingsMenuButton"), popover = $("settingsPopover"), control = $("settingsControl");
    function position() {
      if (popover.hidden || !Number.isFinite(window.innerWidth)) return;
      const anchor = button.getBoundingClientRect();
      const width = popover.offsetWidth, height = popover.offsetHeight;
      popover.style.position = "fixed";
      popover.style.right = "auto";
      popover.style.left = Math.max(8, Math.min(anchor.right - width, window.innerWidth - width - 8)) + "px";
      popover.style.top = Math.max(8, Math.min(anchor.bottom + 8, window.innerHeight - height - 8)) + "px";
    }
    function show(open, focus) {
      popover.hidden = !open; button.setAttribute("aria-expanded", String(open));
      if (open) position();
      if (focus) (open ? $("chooseExportFolder") : button).focus();
    }
    if (window.addEventListener) {
      window.addEventListener("resize", position);
      window.addEventListener("scroll", position, true);
    }
    button.addEventListener("click", function () { show(popover.hidden, true); });
    document.addEventListener("click", function (event) {
      if (!popover.hidden && !control.contains(event.target)) show(false, false);
    });
    control.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !popover.hidden) { event.preventDefault(); show(false, true); }
      event.stopPropagation();
    });
    $("chooseExportFolder").addEventListener("click", async function () {
      const result = await exportDestination.select();
      if (result.status === "unsupported") showToast("이 브라우저는 폴더 선택을 지원하지 않아요. 로컬 다운로드를 사용할 수 있어요.");
      else if (result.status === "denied") showToast("폴더 접근을 허용하지 않았어요. 기존 저장 위치를 유지합니다.");
      else if (result.status === "granted" && !result.persistent) showToast("폴더를 선택했어요. 이 브라우저에서는 다음 방문에 복원되지 않을 수 있어요.");
    });
    $("authorizeExportFolder").addEventListener("click", async function () {
      if (!await exportDestination.authorize()) showToast("폴더에 접근할 수 없어요. 로컬 다운로드를 사용할 수 있어요.");
    });
    $("resetExportFolder").addEventListener("click", function () { exportDestination.reset(); });
    renderExportDestination();
  }
  function renderToolbarState() {
    document.querySelector(".workspace-grid").classList.toggle("toolbar-collapsed", state.toolbarCollapsed);
    document.querySelector(".tool-dock").hidden = state.toolbarCollapsed;
    $("toolbarRestore").hidden = !state.toolbarCollapsed;
    if (state.toolbarCollapsed) closeToolMenu();
  }
  function setToolbarCollapsed(collapsed) {
    const canvas = $("canvasArea");
    const before = canvas.getBoundingClientRect();
    state.toolbarCollapsed = collapsed;
    renderToolbarState();
    const after = canvas.getBoundingClientRect();
    state.pan.x += before.left + before.width / 2 - (after.left + after.width / 2);
    state.pan.y += before.top + before.height / 2 - (after.top + after.height / 2);
    updateCanvasViewport();
    schedulePreferencesSave();
    $(collapsed ? "restoreToolbar" : "collapseToolbar").focus();
  }
  function preferencesJson(snapshot) { return JSON.stringify(Object.assign({ version: 1 }, snapshot)); }
  function schedulePreferencesSave() {
    if (!preferencesReady) return;
    const json = preferencesJson(MI4MEPreferences.snapshot(state));
    const logoData = state.watermark.logo && state.watermark.logo.dataUrl || null;
    if (json === pendingPreferencesJson || (!pendingPreferencesJson && json === savedPreferencesJson && logoData === savedLogoData)) return;
    pendingPreferencesJson = json;
    clearTimeout(preferencesTimer);
    preferencesTimer = setTimeout(function () { flushPreferences(); }, 300);
  }
  function flushPreferences() {
    if (!preferencesReady) return preferencesQueue;
    clearTimeout(preferencesTimer); pendingPreferencesJson = null;
    const snapshot = MI4MEPreferences.snapshot(state);
    const json = preferencesJson(snapshot), logo = state.watermark.logo;
    const logoData = logo && logo.dataUrl || null;
    // Serialize writes so a slow logo transaction cannot overwrite newer preferences.
    preferencesQueue = preferencesQueue.then(async function () {
      if (json === savedPreferencesJson && logoData === savedLogoData) return;
      let storedJson = json;
      if (logoData && logo.assetId && logo.assetId !== "factory-marble" && logoData !== savedLogoData) {
        let stored = false;
        try { stored = await watermarkStore("save", logo, "logo:" + logo.assetId); } catch (_) {}
        if (!stored) {
          // Keep other preferences usable if the browser cannot store this logo.
          snapshot.watermark.logo = null;
          storedJson = preferencesJson(snapshot);
        }
      }
      try {
        localStorage.setItem(MI4MEPreferences.storageKey, storedJson);
        savedPreferencesJson = storedJson; savedLogoData = storedJson === json ? logoData : null;
      } catch (_) { /* Storage may be disabled or full. Manual project files still work. */ }
    }).catch(function () {});
    return preferencesQueue;
  }
  async function initializePreferences() {
    let saved = null;
    try {
      const raw = localStorage.getItem(MI4MEPreferences.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && typeof parsed === "object" && !Array.isArray(parsed)) saved = parsed;
      }
    } catch (_) {}
    if (saved) await applyPreferences(saved);
    savedPreferencesJson = preferencesJson(MI4MEPreferences.snapshot(state));
    const initialJson = savedPreferencesJson;
    const logo = state.watermark.logo;
    try {
      if (saved && logo && /^custom-/.test(logo.assetId || "") && !logo.dataUrl) {
        const stored = await watermarkStore("load", null, "logo:" + logo.assetId);
        if (stored && state.watermark.logo === logo) {
          state.watermark = portableWatermark(Object.assign({}, state.watermark, { logo: stored }));
          savedLogoData = state.watermark.logo && state.watermark.logo.dataUrl || null;
          refreshWatermark();
        }
      } else if (!saved) {
        // Migrate the watermark saved by older versions when no preferences exist yet.
        const legacy = await watermarkStore("load");
        if (legacy && preferencesJson(MI4MEPreferences.snapshot(state)) === initialJson) {
          state.watermark = portableWatermark(Object.assign({}, state.watermark, legacy));
          refreshWatermark();
        }
      }
    } catch (_) { /* IndexedDB is optional. */ }
    preferencesReady = true;
    schedulePreferencesSave();
  }
  function bytesLabel(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "예시 이미지";
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1024 / 1024).toFixed(1) + " MB";
  }
  function currentImage() {
    return state.images.find(function (img) { return img.id === state.activeId && canEditImage(img.id); }) ||
      state.images.find(function (img) { return state.selectedIds.includes(img.id) && canEditImage(img.id); }) || null;
  }
  function makeAutoFrameNode() {
    return MI4MECore.normalizeObject({ id: AUTO_FRAME_ID, type: "auto-frame", name: "AUTO LAYER", x: 0, y: 0, width: 1, height: 1, locked: false, visible: true });
  }
  function ensureAutoFrameNode() {
    state.autoFrame = Object.assign({ id: AUTO_FRAME_ID, layoutOrigin: null }, MI4MEPreferences.defaults().autoFrame, state.autoFrame || {});
    state.autoFrame.id = AUTO_FRAME_ID;
    state.autoFrame.adjustments = MI4MECore.normalizeAdjustments(state.autoFrame.adjustments);
    state.autoFrame.output = Object.assign({}, MI4MEPreferences.defaults().autoFrame.output, state.autoFrame.output || {});
    if (!["image/png", "image/jpeg", "image/webp"].includes(state.autoFrame.output.format)) state.autoFrame.output.format = "image/png";
    state.autoFrame.output.quality = Math.max(0.1, Math.min(1, Number(state.autoFrame.output.quality) || 0.9));
    state.autoFrame.defaultWidth = Math.max(1, Math.min(10000, Number(state.autoFrame.defaultWidth) || 700));
    state.autoFrame.defaultHeight = Math.max(1, Math.min(10000, Number(state.autoFrame.defaultHeight) || 525));
    state.autoFrame.lockedRatio = Number(state.autoFrame.lockedRatio) > 0 ? Number(state.autoFrame.lockedRatio) : state.autoFrame.defaultWidth / state.autoFrame.defaultHeight;
    state.autoFrame.frameSpacing = Math.max(0, Math.min(2000, Number(state.autoFrame.frameSpacing) || 0));
    if (!["cover","contain"].includes(state.autoFrame.defaultFitMode)) state.autoFrame.defaultFitMode = "cover";
    const autoNodes = state.objects.filter(function (item) { return item.type === "auto-frame"; });
    let node = autoNodes.find(function (item) { return item.id === AUTO_FRAME_ID; }) || autoNodes[0] || makeAutoFrameNode();
    const autoIds = new Set(autoNodes.map(function (item) { return item.id; }));
    state.objects.forEach(function (item) {
      if (autoIds.has(MI4MECore.parentId(item))) {
        item.parentId = AUTO_FRAME_ID; delete item.parentFrameId;
      }
    });
    node.id = AUTO_FRAME_ID;
    node.name = "AUTO LAYER"; node.parentId = null; delete node.parentFrameId;
    node.x = 0; node.y = 0; node.width = 1; node.height = 1; node.rotation = 0;
    node.locked = node.locked === true; node.visible = node.visible !== false;
    state.objects = [node].concat(state.objects.filter(function (item) { return item.type !== "auto-frame" && item.id !== AUTO_FRAME_ID; }));
    return node;
  }
  function autoFrameChildren() {
    return MI4MECore.childrenOf(state.objects, AUTO_FRAME_ID).filter(function (item) { return item.type === "frame"; });
  }
  function isAutoLayerLocked() {
    return MI4MECore.isLocked(state.objects, AUTO_FRAME_ID);
  }
  function allAutoFrameFrames() {
    return MI4MECore.descendants(state.objects, AUTO_FRAME_ID).filter(function (item) { return item.type === "frame"; });
  }
  function isInAutoFrame(item) {
    return !!item && MI4MECore.ancestors(state.objects, item.id).some(function (ancestor) { return ancestor.id === AUTO_FRAME_ID; });
  }
  function workspaceLayerForPlacement(item) {
    return item ? MI4MECore.ancestors(state.objects, item.id).find(function (ancestor) { return ancestor.type === "workspace-layer"; }) || null : null;
  }
  function sharedAdjustmentsForPlacement(item) {
    if (!item) return null;
    if (isInAutoFrame(item)) return state.autoFrame.adjustments;
    const layer = workspaceLayerForPlacement(item);
    return layer ? layer.sharedAdjustments : (item.detachedAdjustments || null);
  }
  function primaryImagePlacement(imageId) {
    return state.objects.find(function (item) { return item.type === "image" && item.imageId === imageId && !item.duplicateOf; }) ||
      state.objects.find(function (item) { return item.type === "image" && item.imageId === imageId; }) || null;
  }
  function isAutoFrameSelected() {
    return state.selectedObjectIds.length === 1 && state.selectedObjectIds[0] === AUTO_FRAME_ID;
  }
  function autoFrameLayoutOrigin() {
    if (!state.autoFrame.layoutOrigin) {
      state.autoFrame.layoutOrigin = {
        x: 2000 - state.pan.x / state.canvasZoom - state.autoFrame.defaultWidth - state.autoFrame.frameSpacing / 2,
        y: 1500 - state.pan.y / state.canvasZoom - state.autoFrame.defaultHeight / 2
      };
    }
    return state.autoFrame.layoutOrigin;
  }
  function selectedImages() {
    return state.images.filter(function (img) { return state.selectedIds.includes(img.id) && canEditImage(img.id); });
  }
  function canEditImage(imageId) {
    const placements = state.objects.filter(function (item) { return item.type === "image" && item.imageId === imageId; });
    return placements.length > 0 && placements.every(function (item) { return MI4MECore.canInteract(state.objects, item.id); });
  }
  function currentImagePlacement(image) {
    if (!image) return null;
    const selected = new Set(state.selectedObjectIds);
    return state.objects.find(function (item) { return item.type === "image" && item.imageId === image.id && selected.has(item.id); }) ||
      state.objects.find(function (item) { return item.type === "image" && item.imageId === image.id && MI4MECore.ancestors(state.objects, item.id).some(function (ancestor) { return selected.has(ancestor.id); }); }) ||
      state.objects.find(function (item) { return item.type === "image" && item.imageId === image.id; }) || null;
  }
  function syncImageCanvasObjects(imageIds, excludedObjectId) {
    const ids = new Set(imageIds);
    state.objects.forEach(function (item) {
      if (item.type !== "image" || !ids.has(item.imageId) || item.id === excludedObjectId) return;
      const image = state.images.find(function (entry) { return entry.id === item.imageId; });
      if (!image) return;
      if (MI4MECore.parentId(item)) return;
      const pixelScale = item.pixelScale || (item.width / Math.max(1, image.width));
      item.pixelScale = pixelScale;
      item.width = Math.max(1, Math.round(image.settings.width * pixelScale));
      item.height = Math.max(1, Math.round(image.settings.height * pixelScale));
    });
  }
  function ratioLabel(width, height) {
    if (!width || !height) return "사용자 설정";
    const ratio = width / height;
    const known = [[16/9,"16:9"],[4/3,"4:3"],[1,"1:1"],[3/2,"3:2"]];
    for (const item of known) if (Math.abs(ratio - item[0]) < 0.025) return item[1];
    return "사용자 설정";
  }
  function settingDefaults(width, height) {
    return { width: width, height: height, brightness: 0, contrast: 0, saturation: 0, temperature: 0 };
  }
  function formatAdjustment(value) {
    const rounded = Math.round((Number(value) || 0) * 10) / 10;
    return String(Number(rounded.toFixed(1)));
  }
  function adjustmentFilter(settings) {
    const value = settings || {};
    const temperature = Number(value.temperature) || 0;
    const rounded = function (number) { return Math.round(number * 1000) / 1000; };
    return "brightness(" + rounded(100 + (Number(value.brightness) || 0) * .48) + "%) contrast(" +
      rounded(100 + (Number(value.contrast) || 0) * .6) + "%) saturate(" +
      rounded(100 + (Number(value.saturation) || 0) * .65) + "%) sepia(" + rounded(Math.abs(temperature) / 12) +
      "%) hue-rotate(" + (temperature < 0 ? "180deg" : "0deg") + ")";
  }
  function adjustmentMaskCss(polygon) {
    return "polygon(" + (polygon || []).map(function (point) {
      return (Math.max(0, Math.min(1, point.x)) * 100).toFixed(3) + "% " + (Math.max(0, Math.min(1, point.y)) * 100).toFixed(3) + "%";
    }).join(",") + ")";
  }
  function activeLocalAdjustment(image) {
    if (!image || !state.activeLocalAdjustmentId) return null;
    return (image.localAdjustments || []).find(function (adjustment) { return adjustment.id === state.activeLocalAdjustmentId; }) || null;
  }
  function hasAppliedLocalAdjustment(adjustment) {
    const settings = adjustment && adjustment.settings || {};
    return ["brightness", "contrast", "saturation", "temperature"].some(function (key) {
      return Number.isFinite(Number(settings[key])) && Number(settings[key]) !== 0;
    });
  }
  function removeNeutralLocalAdjustments(image) {
    if (!image || !Array.isArray(image.localAdjustments)) return false;
    const previousLength = image.localAdjustments.length;
    image.localAdjustments = image.localAdjustments.filter(hasAppliedLocalAdjustment);
    if (image.localAdjustments.length !== previousLength) previewImageCache.delete(image.id);
    return image.localAdjustments.length !== previousLength;
  }
  function resetLassoSession() {
    lassoSessionAdjustmentIds.clear();
    state.activeLocalAdjustmentId = null;
    smartSelectionNotice = "";
    if (canvasGesture && canvasGesture.type === "lasso-region") canvasGesture = null;

    if (activeSmartSelectionTask) clearTimeout(activeSmartSelectionTask.timer);
    activeSmartSelectionTask = null;
    smartSelectionRequest++;
    disposeSmartSelectionWorker();

    state.images.forEach(function (image) {
      const previous = image.localAdjustments || [];
      const retained = previous.filter(hasAppliedLocalAdjustment);
      previous.forEach(function (adjustment) {
        if (retained.indexOf(adjustment) === -1) localMaskCanvasCache.delete(adjustment);
      });
      if (retained.length !== previous.length) {
        image.localAdjustments = retained;
        previewImageCache.delete(image.id);
      }
    });

    const currentKey = historyKey(makeHistorySnapshot());
    state.history = state.history.filter(function (snapshot) { return historyKeyWithoutNeutralLocalAdjustments(snapshot) !== currentKey; });
    state.future = state.future.filter(function (snapshot) { return historyKeyWithoutNeutralLocalAdjustments(snapshot) !== currentKey; });
    updateHistoryButtons();

    const box = $("lassoBox"), overlay = $("lassoOverlay"), path = $("lassoPath");
    if (box) {
      box.hidden = true;
      box.classList.remove("selection-box");
      box.style.left = box.style.top = box.style.width = box.style.height = "";
    }
    if (overlay) { overlay.hidden = true; overlay.style.clipPath = ""; }
    if (path) path.setAttribute("d", "");
  }
  function decodeMaskCanvas(adjustment) {
    if (localMaskCanvasCache.has(adjustment)) return localMaskCanvasCache.get(adjustment);
    const mask = adjustment && adjustment.mask;
    if (!mask || !Number.isInteger(mask.pixelWidth) || !Number.isInteger(mask.pixelHeight) || mask.pixelWidth < 1 || mask.pixelHeight < 1 || mask.pixelWidth > 768 || mask.pixelHeight > 768 || typeof mask.data !== "string" || ![mask.x, mask.y, mask.width, mask.height].every(Number.isFinite) || mask.x < 0 || mask.y < 0 || mask.width <= 0 || mask.height <= 0 || mask.x + mask.width > 1.001 || mask.y + mask.height > 1.001) return null;
    try {
      const encoded = atob(mask.data), packed = new Uint8Array(encoded.length);
      if (packed.length < Math.ceil(mask.pixelWidth * mask.pixelHeight / 8)) return null;
      for (let index = 0; index < encoded.length; index++) packed[index] = encoded.charCodeAt(index);
      const canvas = document.createElement("canvas");
      canvas.width = mask.pixelWidth; canvas.height = mask.pixelHeight;
      const context = canvas.getContext("2d");
      if (!context) return null;
      const imageData = context.createImageData(mask.pixelWidth, mask.pixelHeight);
      const pixels = imageData.data, length = mask.pixelWidth * mask.pixelHeight;
      for (let index = 0; index < length; index++) {
        const selected = packed[index >> 3] & (1 << (7 - (index & 7)));
        const offset = index * 4;
        pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = 255;
        pixels[offset + 3] = selected ? 255 : 0;
      }
      context.putImageData(imageData, 0, 0);
      localMaskCanvasCache.set(adjustment, canvas);
      return canvas;
    } catch (_) { return null; }
  }
  function maskCanvasFromAlpha(width, height, alpha) {
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return null;
    const imageData = context.createImageData(width, height), pixels = imageData.data;
    for (let index = 0; index < alpha.length; index++) {
      const offset = index * 4;
      pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = 255;
      pixels[offset + 3] = alpha[index] ? 255 : 0;
    }
    context.putImageData(imageData, 0, 0);
    return canvas;
  }
  function encodeSelectionMask(alpha) {
    const packed = new Uint8Array(Math.ceil(alpha.length / 8));
    for (let index = 0; index < alpha.length; index++) if (alpha[index]) packed[index >> 3] |= 1 << (7 - (index & 7));
    let binary = "";
    for (let offset = 0; offset < packed.length; offset += 0x8000) {
      binary += String.fromCharCode.apply(null, packed.subarray(offset, Math.min(offset + 0x8000, packed.length)));
    }
    return btoa(binary);
  }
  function renderAdjustedCanvas(source, record, width, height, destination, shared) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    const context = canvas.getContext("2d");
    if (!context) return canvas;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    const filters = MI4MECore.adjustmentLevels(shared, record.settings).map(adjustmentFilter);
    context.filter = filters.length ? filters.join(" ") : "none";
    context.drawImage(source, destination.x, destination.y, destination.width, destination.height);
    (record.localAdjustments || []).forEach(function (adjustment) {
      const mask = adjustment.mask && decodeMaskCanvas(adjustment) ? adjustment.mask : null;
      const polygon = adjustment.polygon || [];
      if (!mask && polygon.length < 3) return;
      const points = mask ? [] : polygon.map(function (point) {
        return { x: destination.x + point.x * destination.width, y: destination.y + point.y * destination.height };
      });
      const maskRect = mask ? {
        left: destination.x + mask.x * destination.width,
        top: destination.y + mask.y * destination.height,
        right: destination.x + (mask.x + mask.width) * destination.width,
        bottom: destination.y + (mask.y + mask.height) * destination.height
      } : null;
      const left = Math.max(0, Math.floor(maskRect ? maskRect.left : Math.min.apply(null, points.map(function (point) { return point.x; }))));
      const top = Math.max(0, Math.floor(maskRect ? maskRect.top : Math.min.apply(null, points.map(function (point) { return point.y; }))));
      const right = Math.min(canvas.width, Math.ceil(maskRect ? maskRect.right : Math.max.apply(null, points.map(function (point) { return point.x; }))));
      const bottom = Math.min(canvas.height, Math.ceil(maskRect ? maskRect.bottom : Math.max.apply(null, points.map(function (point) { return point.y; }))));
      const regionWidth = right - left, regionHeight = bottom - top;
      if (regionWidth < 1 || regionHeight < 1) return;
      const region = document.createElement("canvas");
      region.width = regionWidth; region.height = regionHeight;
      const regionContext = region.getContext("2d");
      if (!regionContext) return;
      regionContext.drawImage(canvas, left, top, regionWidth, regionHeight, 0, 0, regionWidth, regionHeight);
      if (mask) {
        const effect = document.createElement("canvas");
        effect.width = regionWidth; effect.height = regionHeight;
        const effectContext = effect.getContext("2d");
        const maskCanvas = decodeMaskCanvas(adjustment);
        if (!effectContext || !maskCanvas) return;
        effectContext.filter = adjustmentFilter(adjustment.settings);
        effectContext.drawImage(region, 0, 0);
        effectContext.filter = "none";
        effectContext.globalCompositeOperation = "destination-in";
        effectContext.drawImage(maskCanvas, maskRect.left - left, maskRect.top - top, maskRect.right - maskRect.left, maskRect.bottom - maskRect.top);
        context.save(); context.filter = "none"; context.drawImage(effect, left, top); context.restore();
        return;
      }
      context.save();
      context.beginPath();
      points.forEach(function (point, index) {
        if (index === 0) context.moveTo(point.x, point.y); else context.lineTo(point.x, point.y);
      });
      context.closePath();
      context.clip();
      context.filter = adjustmentFilter(adjustment.settings);
      context.drawImage(region, 0, 0, regionWidth, regionHeight, left, top, regionWidth, regionHeight);
      context.restore();
    });
    context.filter = "none";
    return canvas;
  }
  function previewImageUrl(record, shared) {
    const adjustments = record.localAdjustments || [];
    const global = record.settings || {};
    if (!adjustments.length) return record.url;
    const key = JSON.stringify([record.url, global, shared, adjustments]);
    const cached = previewImageCache.get(record.id);
    if (cached && cached.key === key) return cached.url;
    const source = record.sourceImage;
    if (!source || !source.complete || !(source.naturalWidth || source.width)) {
      if (!record.previewLoading) {
        record.previewLoading = true;
        const probe = new Image();
        probe.onload = function () {
          record.sourceImage = probe;
          record.previewLoading = false;
          previewImageCache.delete(record.id);
          updatePreview();
        };
        probe.onerror = function () { record.previewLoading = false; };
        probe.src = record.url;
        record.sourceImage = probe;
      }
      return record.url;
    }
    const scale = Math.min(1, 1200 / source.naturalWidth, 1200 / source.naturalHeight);
    const width = Math.max(1, Math.round(source.naturalWidth * scale));
    const height = Math.max(1, Math.round(source.naturalHeight * scale));
    const canvas = renderAdjustedCanvas(source, record, width, height, { x: 0, y: 0, width: width, height: height }, shared);
    const url = canvas.toDataURL("image/png");
    previewImageCache.set(record.id, { key: key, url: url });
    return url;
  }
  function previewFilter(record, shared) {
    if ((record.localAdjustments || []).length) return "none";
    const filters = MI4MECore.adjustmentLevels(shared, record.settings).map(adjustmentFilter);
    return filters.length ? filters.join(" ") : "none";
  }
  function sanitizeNumericText(value, allowDecimal) {
    const raw = String(value).replace(/,/g, ".");
    if (!allowDecimal) return raw.replace(/\D/g, "");
    const negative = raw.trim().startsWith("-");
    const unsigned = raw.replace(/-/g, "");
    const dotIndex = unsigned.indexOf(".");
    const whole = (dotIndex < 0 ? unsigned : unsigned.slice(0, dotIndex)).replace(/\D/g, "");
    const fraction = dotIndex < 0 ? "" : unsigned.slice(dotIndex + 1).replace(/\D/g, "");
    return (negative ? "-" : "") + whole + (dotIndex < 0 ? "" : "." + fraction);
  }
  function cloneHistoryImage(image) {
    const copy = Object.assign({}, image);
    copy.settings = Object.assign({}, image.settings);
    copy.localAdjustments = (image.localAdjustments || []).map(function (adjustment) {
      return {
        id: adjustment.id,
        polygon: (adjustment.polygon || []).map(function (point) { return { x: point.x, y: point.y }; }),
        displayPolygon: adjustment.displayPolygon ? adjustment.displayPolygon.map(function (point) { return { x: point.x, y: point.y }; }) : null,
        settings: Object.assign({}, adjustment.settings),
        mask: adjustment.mask ? Object.assign({}, adjustment.mask) : null
      };
    });
    return copy;
  }
  function cloneHistoryObject(item) {
    const copy = Object.assign({}, item);
    if (item.cropRect) copy.cropRect = Object.assign({}, item.cropRect);
    if (item.points) copy.points = item.points.map(function (point) { return { x: point.x, y: point.y }; });
    if (item.sharedAdjustments) copy.sharedAdjustments = Object.assign({}, item.sharedAdjustments);
    if (item.output) copy.output = Object.assign({}, item.output);
    return copy;
  }
  function makeHistorySnapshot() {
    return {
      images: state.images.map(cloneHistoryImage),
      objects: state.objects.map(cloneHistoryObject),
      autoFrame: Object.assign({}, state.autoFrame, { adjustments: Object.assign({}, state.autoFrame.adjustments), layoutOrigin: state.autoFrame.layoutOrigin && Object.assign({}, state.autoFrame.layoutOrigin) }),
      selectedIds: state.selectedIds.slice(),
      selectedObjectIds: state.selectedObjectIds.slice(),
      activeId: state.activeId
    };
  }
  function historyKey(snapshot) {
    return JSON.stringify({
      images: snapshot.images.map(function (img) {
        return { id: img.id, name: img.name, width: img.width, height: img.height, size: img.size, settings: img.settings, localAdjustments: img.localAdjustments };
      }),
      objects: snapshot.objects,
      autoFrame: snapshot.autoFrame
    });
  }
  function historyKeyWithoutNeutralLocalAdjustments(snapshot) {
    const sanitized = Object.assign({}, snapshot, {
      images: snapshot.images.map(function (image) {
        return Object.assign({}, image, { localAdjustments: (image.localAdjustments || []).filter(hasAppliedLocalAdjustment) });
      })
    });
    return historyKey(sanitized);
  }
  function pushHistorySnapshot(snapshot) {
    state.history.push(snapshot);
    if (state.history.length > 40) state.history.shift();
    state.future = [];
    updateHistoryButtons();
  }
  function captureHistory() {
    if (historyTransaction) commitHistoryTransaction();
    pushHistorySnapshot(makeHistorySnapshot());
  }
  function beginHistoryTransaction() {
    if (!historyTransaction) historyTransaction = makeHistorySnapshot();
  }
  function commitHistoryTransaction() {
    if (!historyTransaction) return;
    const before = historyTransaction;
    historyTransaction = null;
    if (historyKey(before) !== historyKey(makeHistorySnapshot())) pushHistorySnapshot(before);
  }
  function updateHistoryButtons() {
    $("undoButton").disabled = state.history.length === 0;
    $("redoButton").disabled = state.future.length === 0;
  }
  function applyPatchToTargets(patch, recordHistory) {
    const targets = selectedImages();
    if (!targets.length) return;
    const patches = targets.map(function (img) { return patch(img); });
    const changed = targets.some(function (img, index) {
      return Object.keys(patches[index]).some(function (key) { return img.settings[key] !== patches[index][key]; });
    });
    if (changed && recordHistory !== false) captureHistory();
    targets.forEach(function (img, index) { Object.assign(img.settings, patches[index]); });
    syncImageCanvasObjects(targets.map(function (img) { return img.id; }));
    updatePreview();
    updateDimensionFields();
  }
  function updateStatus(message) {
    const status = $("saveStatus");
    if (status) status.textContent = message;
  }
  function showToast(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("visible"); }, 2600);
  }
  function makeDemoSvg(index) {
    const palettes = [
      { sky: "#d6e5e0", sun: "#edc18d", far: "#a7c0b0", near: "#677f71", wall: "#d7d2c3", shade: "#9b9e8c", glass: "#728c80" },
      { sky: "#c9d9d6", sun: "#e9c195", far: "#a6b7a7", near: "#60766b", wall: "#e0d8c7", shade: "#aaa18d", glass: "#738e88" },
      { sky: "#d1ded9", sun: "#e8c28f", far: "#9fb9ad", near: "#647d71", wall: "#ddd7c8", shade: "#999b88", glass: "#728b82" }
    ][index % 3];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 1800 1200"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="' + palettes.sky + '"/><stop offset="1" stop-color="#f0e8d8"/></linearGradient><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#9aafa6"/><stop offset="1" stop-color="' + palettes.glass + '"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".7" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .025 0"/></filter></defs><rect width="1800" height="1200" fill="url(#sky)"/><circle cx="1380" cy="230" r="92" fill="' + palettes.sun + '" opacity=".8"/><path d="M0 645 285 465 530 620 760 410 1080 640 1320 475 1800 690V1200H0Z" fill="' + palettes.far + '" opacity=".62"/><path d="M0 780 350 595 590 760 885 525 1190 770 1460 580 1800 780V1200H0Z" fill="' + palettes.near + '" opacity=".72"/><rect y="790" width="1800" height="410" fill="#87917e"/><path d="M0 920c280-85 520-55 760 6 320 80 680 63 1040-38v312H0Z" fill="#768675"/><rect x="195" y="350" width="1020" height="600" rx="3" fill="' + palettes.wall + '"/><rect x="195" y="350" width="1020" height="34" fill="#f0eee6"/><rect x="195" y="926" width="1020" height="25" fill="#8a8b7e"/><path d="M175 350h1080l-75-78H250Z" fill="#6f7d73"/><path d="M300 423h300v465H300zM654 423h235v465H654zM925 423h245v465H925z" fill="url(#glass)"/><path d="M315 438h270v207H315zM670 438h203v207H670zM941 438h213v207H941z" fill="#cad6ce" opacity=".28"/><path d="M300 664h300M654 664h235M925 664h245M610 423v465M900 423v465" stroke="#f2efe7" stroke-width="17"/><path d="M250 950c90-100 185-115 275-50 68-85 180-90 250-5 92-110 190-122 295-17 60-63 129-70 199-7v329H250Z" fill="#516958"/><path d="M0 1080c310-70 620-70 900 0s590 70 900-8v128H0Z" fill="#526b5c"/><rect width="1800" height="1200" filter="url(#grain)" opacity=".14"/></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function loadDemoImages() {
    const names = ["01 — 숲가의 주택.jpg", "02 — 코트야드 렌더.jpg", "03 — 파사드 스터디.jpg"];
    state.images = names.map(function (name, index) {
      return {
        id: id(), name: name, width: 1800, height: 1200, size: 0,
        url: makeDemoSvg(index), objectUrl: null,
        settings: settingDefaults(state.lastFramePreset.width, state.lastFramePreset.height), localAdjustments: [], demo: true
      };
    });
    state.objects = [makeAutoFrameNode()];
    state.autoFrame.layoutOrigin = null;
    state.images.forEach(function (image, index) {
      const source = new Image();
      source.onload = function () { previewImageCache.delete(image.id); updatePreview(); };
      source.src = image.url;
      image.sourceImage = source;
      createFrameForImage(image, null, index);
    });
    state.selectedIds = [];
    state.selectedObjectIds = [AUTO_FRAME_ID];
    state.activeId = null;
    renderAll();
  }
  function renderAll(preserveLayerRows) {
    if (state.imageEditId && !state.selectedObjectIds.includes(state.imageEditId)) state.imageEditId = null;
    renderSelectionToolButton();
    if (preserveLayerRows) refreshLayerSelection();
    else renderImageList();
    renderBatchStrip();
    renderSelectionState();
    renderProperties();
    updatePreview();
    updateHistoryButtons();
    schedulePreferencesSave();
  }
  function refreshLayerSelection() {
    $("imageList").querySelectorAll(".layer-item").forEach(function (row) {
      const objectId = row.dataset.objectId;
      const selected = objectId
        ? state.selectedObjectIds.includes(objectId)
        : state.selectedIds.includes(row.dataset.imageId);
      row.classList.toggle("selected", selected);
      row.setAttribute("aria-pressed", String(selected));
    });
  }
  function reconcileLayerSelection() {
    state.selectedObjectIds = state.selectedObjectIds.filter(function (objectId) { return objectId === AUTO_FRAME_ID || MI4MECore.canInteract(state.objects, objectId); });
    state.selectedIds = state.selectedObjectIds.length
      ? selectedImageIdsForObjects(state.selectedObjectIds)
      : state.selectedIds.filter(canEditImage);
    state.activeId = state.selectedIds[0] || null;
    if (!state.selectedObjectIds.includes(state.deepSelectionId)) state.deepSelectionId = null;
    if (!state.activeId && state.editMode !== "select") {
      state.cropFrameId = null; state.cropImageObjectId = null; state.activeLocalAdjustmentId = null;
      setActiveTool("select");
    }
  }
  function getLayerEntries() {
    const entries = [];
    const representedImages = new Set();
    function visit(item, depth) {
      const image = item.type === "image" ? state.images.find(function (entry) { return entry.id === item.imageId; }) : null;
      if (image) representedImages.add(image.id);
      entries.push({ type: item.type, image: image, object: item, duplicate: !!item.duplicateOf, depth: depth });
      if (state.collapsedLayers.has(item.id)) {
        MI4MECore.descendants(state.objects, item.id).forEach(function (child) {
          if (child.type === "image") { const childImage = state.images.find(function (entry) { return entry.id === child.imageId; }); if (childImage) representedImages.add(childImage.id); }
        });
        return;
      }
      MI4MECore.frontToBack(state.objects, item.id).forEach(function (child) { visit(child, depth + 1); });
    }
    const roots = MI4MECore.roots(state.objects);
    roots.filter(function (item) { return item.id === AUTO_FRAME_ID; }).forEach(function (item) { visit(item, 0); });
    roots.filter(function (item) { return item.id !== AUTO_FRAME_ID; }).reverse().forEach(function (item) { visit(item, 0); });
    state.images.forEach(function (image) {
      if (!representedImages.has(image.id)) entries.push({ type: "image", image: image, object: null, duplicate: false, depth: 0 });
    });
    return entries;
  }
  function renderImageList(destination) {
    const list = destination || $("imageList");
    const entries = getLayerEntries();
    const filtered = entries.filter(function (entry) {
      if (entry.type === "auto-frame") return true;
      const name = entry.object ? entry.object.name : (entry.image ? entry.image.name : "레이어");
      return String(name || "").toLowerCase().includes(state.search.toLowerCase());
    });
    $("layerCount").textContent = "레이어 " + Math.max(entries.length, state.objects.length) + "개";
    if (!filtered.length) {
      list.innerHTML = '<div class="no-results">' + (entries.length ? "검색 결과가 없어요." : "아직 이미지나 프레임이 없어요.") + "</div>";
      return;
    }
    list.innerHTML = filtered.map(function (entry) {
      const image = entry.image;
      const object = entry.object;
      const objectId = object ? object.id : "";
      const imageId = image ? image.id : "";
      const name = object ? object.name : (image ? image.name : "레이어");
      const selectedByAsset = !state.selectedObjectIds.length && image && state.selectedIds.includes(image.id);
      const selected = (object && state.selectedObjectIds.includes(object.id)) || selectedByAsset || (!object && image && state.selectedIds.includes(image.id));
      const ancestors = object ? MI4MECore.ancestors(state.objects, object.id) : [];
      const effectivelyVisible = !object || (object.visible !== false && ancestors.every(function (parent) { return parent.visible !== false; }));
      const effectivelyLocked = object && (object.locked || ancestors.some(function (parent) { return parent.locked; }));
      const thumbnail = entry.type === "auto-frame"
        ? '<span class="layer-thumb layer-auto-frame-thumb">' + icons.autoFrame + '</span>'
        : (entry.type === "frame"
        ? '<span class="layer-thumb layer-frame-thumb">' + icons.frame + "</span>"
        : (image ? '<span class="layer-thumb layer-image-thumb"><img data-layer-image="' + image.id + '" src="' + escapeHtml(previewImageUrl(image, sharedAdjustmentsForPlacement(entry.object))) + '" style="filter:' + previewFilter(image, sharedAdjustmentsForPlacement(entry.object)) + '" alt="" draggable="false"></span>' : '<span class="layer-thumb layer-frame-thumb">' + (icons[entry.type] || (entry.type === "group" ? "▧" : "◈")) + "</span>"));
      const autoFrames = entry.type === "auto-frame" ? allAutoFrameFrames() : [];
      const detail = entry.type === "workspace-layer" ? "레이어 · " + MI4MECore.childrenOf(state.objects, object.id).length + "개 항목" : entry.type === "auto-frame"
        ? ratioLabel(state.autoFrame.defaultWidth, state.autoFrame.defaultHeight) + " · " + state.autoFrame.defaultWidth + " × " + state.autoFrame.defaultHeight + " · " + autoFrames.length + "개 Frame"
        : (entry.type === "frame"
        ? "프레임 · " + object.width + " × " + object.height
        : (entry.type === "image" && image ? (MI4MECore.parentId(object || {}) ? "이미지 · " + (state.objects.find(function (parent) { return parent.id === MI4MECore.parentId(object); }) || {}).name : image.width + " × " + image.height + " · " + bytesLabel(image.size)) : entry.type === "group" ? "그룹 · " + MI4MECore.childrenOf(state.objects, object.id).length + "개 항목" : entry.type));
      const canReorder = !!object && entry.type !== "auto-frame" && MI4MECore.canInteract(state.objects, object.id);
      const indent = Math.min(entry.depth * 12, 72);
      const hasChildren = object && MI4MECore.childrenOf(state.objects, object.id).length;
      const collapsed = object && state.collapsedLayers.has(object.id);
      const disclosure = hasChildren
        ? '<button type="button" class="layer-disclosure" data-layer-collapse aria-expanded="' + !collapsed + '" aria-label="' + (collapsed ? "하위 레이어 펼치기" : "하위 레이어 접기") + '">' + (collapsed ? icons.chevronRight : icons.chevronDown) + '</button>'
        : "";
      const inheritedLock = effectivelyLocked && !object.locked;
      const inheritedHidden = !!object && !effectivelyVisible && object.visible !== false;
      const lockLabel = inheritedLock ? "상위 레이어 잠금" : (object && object.locked ? "잠금 해제" : "레이어 잠금");
      const visibilityLabel = inheritedHidden ? "상위 레이어 숨김" : (object && object.visible === false ? "레이어 표시" : "레이어 숨기기");
      const actions = object ?
        '<button type="button" class="layer-action ' + (effectivelyLocked ? "state-active" : "") + '" data-layer-toggle="locked" ' + (inheritedLock ? "disabled" : "") + ' aria-pressed="' + !!effectivelyLocked + '" aria-label="' + lockLabel + '" title="' + lockLabel + '">' + (effectivelyLocked ? icons.lock : icons.unlock) + '</button>' +
        '<button type="button" class="layer-action ' + (!effectivelyVisible ? "state-active" : "") + '" data-layer-toggle="visible" ' + (inheritedHidden ? "disabled" : "") + ' aria-pressed="' + !!effectivelyVisible + '" aria-label="' + visibilityLabel + '" title="' + visibilityLabel + '">' + (!effectivelyVisible ? icons.eyeOff : icons.eye) + '</button>' : "";
      return '<div class="layer-item ' + (entry.type === "workspace-layer" ? "workspace-layer-row " : "") + (entry.type === "frame" ? "frame-layer " : "") + (entry.type === "auto-frame" ? "auto-frame-layer " : "") + (entry.depth ? "child-layer " : "") + (!effectivelyVisible ? "is-hidden " : "") + (effectivelyLocked ? "is-locked " : "") + (selected ? "selected" : "") + '" style="--layer-depth:' + Math.min(entry.depth, 8) + ';--layer-indent:' + indent + 'px" data-object-id="' + objectId + '" data-image-id="' + imageId + '" data-kind="' + entry.type + '" data-duplicate="' + entry.duplicate + '" draggable="' + canReorder + '" role="button" tabindex="0" aria-pressed="' + !!selected + '">' +
        '<span class="layer-disclosure-slot">' + disclosure + '</span>' +
        thumbnail +
        '<span class="layer-copy"><span class="layer-name" title="두 번 클릭해 이름 변경">' + escapeHtml(name) + '</span><span class="layer-size">' + escapeHtml(detail) + "</span></span>" +
        '<span class="layer-actions">' + actions + '</span></div>';
    }).join("");
    list.querySelectorAll(".layer-item").forEach(function (row) {
      row.addEventListener("click", function (event) {
        if (event.target.closest("[data-layer-collapse]")) { event.stopPropagation(); const object = state.objects.find(function (entry) { return entry.id === row.dataset.objectId; }); if (object) { if (state.collapsedLayers.has(object.id)) state.collapsedLayers.delete(object.id); else state.collapsedLayers.add(object.id); renderImageList(); } return; }
        const toggle = event.target.closest("[data-layer-toggle]");
        if (toggle) {
          event.stopPropagation();
          const item = state.objects.find(function (entry) { return entry.id === row.dataset.objectId; });
          if (!item) return;
          captureHistory();
          const key = toggle.dataset.layerToggle;
          item[key] = key === "visible" ? item.visible === false : !item.locked;
          if (key === "locked" && item.id !== AUTO_FRAME_ID && !item.locked && !MI4MECore.isLocked(state.objects, item.id)) {
            allAutoFrameFrames().filter(function (frame) { return frame.sizeMode === "linked" && !MI4MECore.isLocked(state.objects, frame.id); }).forEach(function (frame) {
              MI4MECore.childrenOf(state.objects, frame.id).filter(function (child) {
                return child.type === "image" && child.autoFit !== false && !MI4MECore.isLocked(state.objects, child.id);
              }).forEach(function (child) { child.fillMode = state.autoFrame.defaultFitMode; });
            });
            syncLinkedAutoFrames();
          }
          reconcileLayerSelection();
          renderAll();
          return;
        }
        const targetObjectId = row.dataset.objectId;
        const targetImageId = row.dataset.imageId;
        if (targetObjectId) {
          selectCanvasObject(targetObjectId, event.ctrlKey || event.metaKey || event.shiftKey, true, true);
          return;
        }
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          const next = new Set(state.selectedIds);
          if (next.has(targetImageId)) next.delete(targetImageId); else next.add(targetImageId);
          state.selectedIds = Array.from(next);
          if (!state.selectedIds.length) state.selectedIds = [targetImageId];
        } else {
          state.selectedIds = [targetImageId];
        }
        state.selectedObjectIds = [];
        state.activeId = targetImageId;
        state.compare = false;
        renderAll();
      });
      row.addEventListener("keydown", function (event) {
        if (event.target === row && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); row.click(); }
      });
      row.addEventListener("dblclick", function (event) {
        if (event.target.closest("button")) return;
        event.preventDefault(); event.stopPropagation();
        const image = state.images.find(function (entry) { return entry.id === row.dataset.imageId; });
        const object = state.objects.find(function (entry) { return entry.id === row.dataset.objectId; });
        if (object && (object.type === "auto-frame" || !MI4MECore.canInteract(state.objects, object.id))) return;
        const currentName = object && (object.type !== "image" || object.duplicateOf) ? object.name : (image ? image.name : (object && object.name));
        if (!currentName) return;
        const label = row.querySelector(".layer-name");
        if (!label) return;
        const input = document.createElement("input");
        input.className = "layer-name-input"; input.value = currentName;
        input.setAttribute("aria-label", "레이어 이름");
        let finished = false;
        function finish(commit) {
          if (finished) return;
          finished = true;
          const renamed = input.value.trim();
          if (!commit || !renamed || renamed === currentName) {
            input.replaceWith(label); row.draggable = !!object && MI4MECore.canInteract(state.objects, object.id);
            return;
          }
          captureHistory();
          if (object && (object.type !== "image" || object.duplicateOf)) {
            object.name = renamed;
          } else if (image) {
            image.name = renamed;
            state.objects.forEach(function (item) {
              if (item.type === "image" && item.imageId === image.id && !item.duplicateOf) item.name = renamed;
            });
          }
          renderAll();
          updateStatus("이름 업데이트됨");
        }
        row.draggable = false;
        input.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
        input.addEventListener("click", function (e) { e.stopPropagation(); });
        input.addEventListener("dblclick", function (e) { e.stopPropagation(); });
        input.addEventListener("keydown", function (e) {
          e.stopPropagation();
          if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); finish(true); }
          if (e.key === "Escape") { e.preventDefault(); finish(false); }
        });
        input.addEventListener("blur", function () { finish(true); });
        label.replaceWith(input); input.focus(); input.select();
      });
      row.addEventListener("pointerdown", function (event) {
        row.dataset.actionPressed = event.target.closest("button") ? "true" : "false";
      });
      row.addEventListener("dragstart", function (event) {
        if (!row.dataset.objectId || row.dataset.objectId === AUTO_FRAME_ID || row.dataset.actionPressed === "true" || event.target.closest("button") || !MI4MECore.canInteract(state.objects, row.dataset.objectId)) { event.preventDefault(); return; }
        const ids = state.selectedObjectIds.includes(row.dataset.objectId) ? state.selectedObjectIds.slice() : [row.dataset.objectId];
        layerDrag = { ids: ids };
        event.dataTransfer.setData("application/x-mi4me-layer", row.dataset.objectId);
        event.dataTransfer.setData("text/plain", row.dataset.imageId || row.dataset.objectId);
        event.dataTransfer.effectAllowed = "move";
      });
      row.addEventListener("dragend", clearLayerDrag);
      row.addEventListener("dragover", function (event) {
        if (!layerDrag) return;
        const targetId = row.dataset.objectId;
        const target = state.objects.find(function (item) { return item.id === targetId; });
        if (!target) return;
        const rect = row.getBoundingClientRect();
        const fraction = (event.clientY - rect.top) / Math.max(1, rect.height);
        const container = ["frame","group","auto-frame","workspace-layer"].includes(target.type);
        const position = target.id === AUTO_FRAME_ID ? "inside" : container && fraction >= .25 && fraction <= .75 ? "inside" : fraction < .5 ? "above" : "below";
        const valid = MI4MECore.canMoveLayers(state.objects, layerDrag.ids, targetId, position, AUTO_FRAME_ID);
        clearLayerIndicators();
        if (!valid) { clearTimeout(layerHoverTimer); layerHoverId = null; layerDrag.drop = null; return; }
        event.preventDefault(); event.stopPropagation();
        event.dataTransfer.dropEffect = "move";
        layerDrag.drop = { targetId: targetId, position: position };
        row.classList.add("layer-drop-" + position);
        if (position === "inside" && state.collapsedLayers.has(targetId)) {
          if (layerHoverId !== targetId) {
            clearTimeout(layerHoverTimer); layerHoverId = targetId;
            layerHoverTimer = setTimeout(function () { if (layerDrag && layerHoverId === targetId) expandLayerDuringDrag(targetId); }, 650);
          }
        } else { clearTimeout(layerHoverTimer); layerHoverId = null; }
      });
      row.addEventListener("dragleave", function (event) {
        if (!row.contains(event.relatedTarget)) {
          row.classList.remove("layer-drop-above", "layer-drop-below", "layer-drop-inside");
          if (layerHoverId === row.dataset.objectId) { clearTimeout(layerHoverTimer); layerHoverId = null; }
        }
      });
      row.addEventListener("drop", function (event) {
        if (!layerDrag || !layerDrag.drop || layerDrag.drop.targetId !== row.dataset.objectId) return;
        event.preventDefault(); event.stopPropagation();
        const drop = layerDrag.drop, ids = layerDrag.ids.slice();
        clearLayerDrag();
        moveLayerSelection(ids, drop.targetId, drop.position);
      });
    });
  }
  function clearLayerIndicators() {
    $("imageList").querySelectorAll(".layer-drop-above, .layer-drop-below, .layer-drop-inside").forEach(function (row) {
      row.classList.remove("layer-drop-above", "layer-drop-below", "layer-drop-inside");
    });
    $("workspaceRootDrop").classList.remove("is-drop-target");
  }
  function clearLayerDrag() {
    clearTimeout(layerHoverTimer); layerHoverId = null; layerDrag = null; clearLayerIndicators();
  }
  function expandLayerDuringDrag(id) {
    state.collapsedLayers.delete(id);
    const list = $("imageList"), temporary = document.createElement("div");
    renderImageList(temporary);
    const existing = new Map(Array.from(list.querySelectorAll(".layer-item")).map(function (row) { return [row.dataset.objectId, row]; }));
    const rows = Array.from(temporary.querySelectorAll(".layer-item"));
    for (let i = rows.length - 1; i >= 0; i--) {
      const row = rows[i];
      if (existing.has(row.dataset.objectId)) continue;
      let next = null;
      for (let j = i + 1; j < rows.length; j++) if (existing.has(rows[j].dataset.objectId)) { next = existing.get(rows[j].dataset.objectId); break; }
      list.insertBefore(row, next); existing.set(row.dataset.objectId, row);
    }
    const parent = existing.get(id), disclosure = parent && parent.querySelector("[data-layer-collapse]");
    if (disclosure) { disclosure.innerHTML = icons.chevronDown; disclosure.setAttribute("aria-expanded", "true"); }
  }
  function moveLayerSelection(ids, targetId, position) {
    if (!MI4MECore.canMoveLayers(state.objects, ids, targetId, position, AUTO_FRAME_ID)) return;
    commitHistoryTransaction();
    const before = makeHistorySnapshot();
    const autoImages = new Set(state.objects.filter(function (item) { return item.type === "image" && isInAutoFrame(item); }).map(function (item) { return item.id; }));
    const workspaceImages = new Set(state.objects.filter(function (item) { return item.type === "image" && !!workspaceLayerForPlacement(item); }).map(function (item) { return item.id; }));
    if (!MI4MECore.moveLayers(state.objects, ids, targetId, position, AUTO_FRAME_ID)) return;
    state.objects.filter(function (item) { return item.type === "image"; }).forEach(function (item) {
      const inAuto = isInAutoFrame(item);
      if (autoImages.has(item.id) && !inAuto) {
        const adjustments = MI4MECore.normalizeAdjustments(state.autoFrame.adjustments);
        delete item.detachedAdjustments;
        if (Object.values(adjustments).some(function (value) { return value !== 0; })) item.detachedAdjustments = [adjustments];
      } else if (!autoImages.has(item.id) && inAuto) delete item.detachedAdjustments;
      if (workspaceLayerForPlacement(item) || workspaceImages.has(item.id)) delete item.detachedAdjustments;
    });
    pushHistorySnapshot(before);
    if (position === "inside") state.collapsedLayers.delete(targetId);
    state.selectedObjectIds = ids.filter(function (id) { return id !== AUTO_FRAME_ID; });
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = state.selectedIds[0] || null;
    renderAll();
  }
  function batchPreviewSize(item) {
    const unit = item.type === "image" ? imageExportUnit(item) : item;
    const bounds = item.type === "image" || item.type === "frame" ? imageExportBounds(unit) : unit;
    const ratio = Math.min(94 / bounds.width, 44 / bounds.height);
    return { width: Math.max(1, Math.round(bounds.width * ratio)), height: Math.max(1, Math.round(bounds.height * ratio)) };
  }
  function renderBatchStrip() {
    const strip = $("batchStrip");
    const selected = state.selectedObjectIds.length ? state.selectedObjectIds : state.selectedIds.map(primaryImagePlacement).filter(Boolean).map(function (item) { return item.id; });
    const items = MI4MECore.previewTargets(state.objects, selected, AUTO_FRAME_ID);
    const selectedRoot = selected.length === 1 && state.objects.find(function (item) { return item.id === selected[0]; });
    const groupClass = selectedRoot && selectedRoot.type === "auto-frame" ? "batch-auto-group" :
      selectedRoot && selectedRoot.type === "workspace-layer" ? "batch-layer-group" : "";
    $("batchCount").textContent = items.length;
    const layout = JSON.stringify([groupClass, items.map(function (item) {
      const size = batchPreviewSize(item);
      return [item.id, size.width, size.height, item.name, item.type];
    })]);
    const key = JSON.stringify([layout, state.objects, state.images.map(function (image) { return [image.id, image.url, image.settings, image.localAdjustments]; }), state.autoFrame.adjustments, watermarkRevision]);
    if (key === batchPreviewKey) return;
    batchPreviewKey = key;
    const revision = ++batchPreviewRevision;
    if (layout !== batchPreviewLayout) {
      batchPreviewLayout = layout;
      const previews = items.map(function (item) {
        const size = batchPreviewSize(item), w = size.width, h = size.height;
        const typeLabel = item.type === "frame" ? "프레임" : "이미지";
        return '<button type="button" class="batch-preview" data-preview-id="' + escapeHtml(item.id) + '" title="' + typeLabel + '" aria-label="' + escapeHtml((item.name || "레이어") + " " + typeLabel) + '"><canvas width="' + w * 2 + '" height="' + h * 2 + '" style="width:' + w + 'px;height:' + h + 'px"></canvas><span class="batch-type-label">' + typeLabel + '</span></button>';
      }).join("");
      strip.innerHTML = groupClass && items.length ? '<div class="' + groupClass + '">' + previews + '</div>' : previews;
      strip.querySelectorAll("[data-preview-id]").forEach(function (button) {
        button.addEventListener("click", function (event) { selectCanvasObject(button.dataset.previewId, !!(event.ctrlKey || event.metaKey || event.shiftKey), true); });
      });
    }
    requestAnimationFrame(async function () {
      if (revision !== batchPreviewRevision) return;
      const buttons = Array.from(strip.querySelectorAll("[data-preview-id]"));
      for (const button of buttons) {
        if (revision !== batchPreviewRevision) return;
        const item = state.objects.find(function (entry) { return entry.id === button.dataset.previewId; });
        const canvas = button.querySelector("canvas");
        if (!item || !canvas) continue;
        try {
          const rendered = await renderPreviewCanvas(item, canvas.width, canvas.height);
          if (revision === batchPreviewRevision) canvas.getContext("2d").drawImage(rendered, 0, 0);
        } catch (error) { console.error("미리보기 렌더링 실패", error); }
      }
    });
  }
  function renderSelectionState() {
    const count = state.selectedIds.length;
    $("selectionSummary").textContent = isAutoFrameSelected() ? "AUTO LAYER" : (state.selectedObjectIds.length || count) + "개 선택";
  }
  function selectedCanvasObjects() {
    return state.objects.filter(function (item) {
      return state.selectedObjectIds.includes(item.id) && (item.type === "auto-frame" || MI4MECore.canInteract(state.objects, item.id));
    });
  }
  function selectedImagePlacements() {
    const selectedObjects = selectedCanvasObjects();
    const selected = selectedObjects.filter(function (item) { return item.type === "image"; });
    if (selected.length) return selected;
    if (selectedObjects.length) return [];
    return state.selectedIds.map(primaryImagePlacement).filter(function (item) {
      return item && MI4MECore.canInteract(state.objects, item.id);
    });
  }
  function selectedImageIdsForObjects(objectIds) {
    const imageIds = new Set();
    (objectIds || []).forEach(function (objectId) {
      const object = state.objects.find(function (item) { return item.id === objectId; });
      if (!object || object.type === "auto-frame") return;
      if (object.type === "image") imageIds.add(object.imageId);
      MI4MECore.descendants(state.objects, object.id).forEach(function (child) {
        if (child.type === "image") imageIds.add(child.imageId);
      });
    });
    return Array.from(imageIds).filter(canEditImage);
  }
  function selectableParent(object) {
    const parents = MI4MECore.ancestors(state.objects, object.id);
    return parents.find(function (item) { return item.type === "frame" || item.type === "group"; }) || null;
  }
  function updateSidebarMode() {
    const frameMode = state.activeTool === "frame";
    $("propertiesView").hidden = frameMode;
    $("frameToolPanel").hidden = !frameMode;
    if (frameMode) return;
    const selectedObjects = selectedCanvasObjects();
    const selectedWorkspaceLayer = selectedWorkspaceLayerForProperties();
    const workspaceSelected = !!selectedWorkspaceLayer;
    const hasCanvasObjects = selectedObjects.length > 0;
    const autoFrameSelected = selectedObjects.length === 1 && selectedObjects[0].type === "auto-frame";
    const frameWithImage = selectedObjects.length === 1 && selectedObjects[0].type === "frame" && state.selectedIds.length === 1;
    const singleFrameSelected = selectedObjects.length === 1 && selectedObjects[0].type === "frame";
    const showImageSettings = !autoFrameSelected && !!currentImage() && (frameWithImage || !selectedObjects.some(function (item) { return item.type !== "image"; }));
    const showCanvasProperties = hasCanvasObjects && !autoFrameSelected && !selectedObjects.some(MI4MECore.isLogicalLayer);
    const directImageSelection = selectedObjects.length > 0 && selectedObjects.every(function (item) { return item.type === "image"; });
    $("propertiesView").classList.toggle("frame-context", singleFrameSelected);
    $("canvasObjectProperties").classList.toggle("frame-properties", singleFrameSelected);
    $("canvasObjectProperties").classList.toggle("image-properties", directImageSelection);
    $("emptyPropertiesTitle").textContent = workspaceSelected ? selectedWorkspaceLayer.name : "선택한 항목이 없습니다";
    $("emptyPropertiesHint").innerHTML = workspaceSelected ? "이미지를 추가하거나 레이어 패널에서 항목을 이곳으로 끌어 넣으세요." : "프레임이나 도형을 추가하거나<br>이미지를 가져오세요.";
    $("emptyProperties").hidden = showImageSettings || showCanvasProperties || autoFrameSelected || workspaceSelected;
    $("autoFrameProperties").hidden = !autoFrameSelected;
    $("workspaceLayerProperties").hidden = !workspaceSelected;
    $("imageSettingsView").hidden = !showImageSettings;
    $("imageDimensionSection").hidden = frameWithImage;
    $("canvasObjectProperties").hidden = !showCanvasProperties;
    if (autoFrameSelected) {
      $("autoFrameProperties").querySelectorAll("input, select, button").forEach(function (control) {
        control.disabled = isAutoLayerLocked();
      });
      const frames = allAutoFrameFrames();
      const linked = frames.filter(function (frame) { return frame.sizeMode === "linked"; }).length;
      $("autoFrameRatio").value = state.autoFrame.aspectRatio === "사용자 설정" ? "custom" : state.autoFrame.aspectRatio;
      $("autoFrameWidth").value = state.autoFrame.defaultWidth;
      $("autoFrameHeight").value = state.autoFrame.defaultHeight;
      $("autoFrameFitMode").value = state.autoFrame.defaultFitMode;
      $("autoFormatSelect").value = state.autoFrame.output.format;
      $("autoQualitySlider").value = Math.round(state.autoFrame.output.quality * 100);
      $("autoQualityOutput").value = Math.round(state.autoFrame.output.quality * 100) + "%";
      $("autoQualityControl").style.display = state.autoFrame.output.format === "image/png" ? "none" : "flex";
      $("autoFrameAspectLock").classList.toggle("locked", !!state.autoFrame.aspectLocked);
      $("autoFrameAspectLock").innerHTML = state.autoFrame.aspectLocked ? icons.lock : icons.unlock;
      $("autoFrameChildCount").textContent = frames.length;
      $("autoFrameLinkedCount").textContent = linked;
      $("autoFrameIndependentCount").textContent = frames.length - linked;
      ["brightness","contrast","saturation","temperature"].forEach(function (key) {
        $("auto-" + key + "Slider").value = state.autoFrame.adjustments[key];
        $("auto-" + key + "Number").value = formatAdjustment(state.autoFrame.adjustments[key]);
      });
    }
    if (workspaceSelected) {
      const layer = MI4MECore.normalizeObject(selectedWorkspaceLayer);
      const locked = MI4MECore.isLocked(state.objects, layer.id);
      $("workspaceLayerProperties").querySelectorAll("input, select, button").forEach(function (control) {
        control.disabled = locked;
      });
      $("workspaceLayerName").textContent = layer.name;
      $("layerFormatSelect").value = layer.output.format;
      $("layerQualitySlider").value = Math.round(layer.output.quality * 100);
      $("layerQualityOutput").value = Math.round(layer.output.quality * 100) + "%";
      $("layerQualityControl").style.display = layer.output.format === "image/png" ? "none" : "flex";
      ["brightness","contrast","saturation","temperature"].forEach(function (key) {
        $("layer-" + key + "Slider").value = layer.sharedAdjustments[key];
        $("layer-" + key + "Number").value = formatAdjustment(layer.sharedAdjustments[key]);
      });
    }
    if (showCanvasProperties) {
      const item = selectedObjects.find(function (entry) { return entry.type !== "image"; }) || selectedObjects[0];
      $("canvasObjectName").textContent = selectedObjects.length > 1 ? selectedObjects.length + "개 선택" : item.name;
      $("objectAvatar").textContent = selectedObjects.length > 9 ? "9+" : String(selectedObjects.length);
      $("objectWidth").value = Math.round(item.width);
      $("objectHeight").value = Math.round(item.height);
      $("objectX").value = Math.round(item.x * 10) / 10;
      $("objectY").value = Math.round(item.y * 10) / 10;
      $("objectRotation").value = rotationInputValue(item.rotation);
      $("objectOpacity").value = Math.round((Number.isFinite(Number(item.opacity)) ? item.opacity : 1) * 100);
      $("objectOpacityField").hidden = false;
      $("frameSizeSection").hidden = !singleFrameSelected;
      $("objectDimensionRow").hidden = singleFrameSelected;
      $("objectPositionRow").hidden = selectedObjects.length > 0 && selectedObjects.every(function (entry) { return entry.type === "frame"; });
      const frameRatio = singleFrameSelected ? item.width / Math.max(1, item.height) : 0;
      const frameRatioPresets = ["16:9", "4:3", "1:1", "3:2"];
      const matchingFrameRatio = frameRatioPresets.find(function (preset) {
        const parts = preset.split(":").map(Number);
        return Math.abs(frameRatio - parts[0] / parts[1]) < 0.01;
      });
      $("frameWidth").value = singleFrameSelected ? Math.round(item.width) : "";
      $("frameHeight").value = singleFrameSelected ? Math.round(item.height) : "";
      $("frameAspectRatio").value = matchingFrameRatio || "custom";
      const frameAspectLocked = singleFrameSelected && item.aspectLocked !== false;
      $("frameAspectLock").classList.toggle("locked", frameAspectLocked);
      $("frameAspectLock").innerHTML = frameAspectLocked ? icons.lock : icons.unlock;
      $("frameAspectLock").setAttribute("aria-label", frameAspectLocked ? "프레임 비율 잠금" : "프레임 비율 잠금 해제");
      $("frameAspectLock").title = frameAspectLocked ? "비율 잠금" : "비율 잠금 해제";
      const imagePlacementForFrame = singleFrameSelected
        ? MI4MECore.descendants(state.objects, item.id).find(function (entry) { return entry.type === "image"; })
        : (item.type === "image" ? item : null);
      $("imageFillModeField").hidden = !imagePlacementForFrame;
      const singleFrame = selectedObjects.length === 1 && item.type === "frame";
      $("frameSizeLinkField").hidden = !singleFrame || !isInAutoFrame(item);
      $("frameSizeLinked").checked = singleFrame && item.sizeMode === "linked";
      $("frameBackgroundField").hidden = !singleFrame;
      $("frameBackgroundColor").value = /^#[0-9a-f]{6}$/i.test(item.backgroundColor || "") ? item.backgroundColor : "#ffffff";
      $("imageFillMode").value = imagePlacementForFrame ? imagePlacementForFrame.fillMode || "cover" : "cover";
    }
  }
  function renderProperties() {
    updateSidebarMode();
    const smartControls = $("smartLassoControls");
    const smartToggle = $("smartSelectionToggle");
    if (smartControls) smartControls.hidden = state.editMode !== "lasso";
    if (smartToggle) smartToggle.checked = state.smartSelection === true;
    $("formatSelect").value = state.output.format;
    $("qualitySlider").value = Math.round(state.output.quality * 100);
    $("qualityOutput").value = Math.round(state.output.quality * 100) + "%";
    $("qualityControl").style.display = state.output.format === "image/png" ? "none" : "flex";
    const image = currentImage();
    if (!image) {
      $("widthInput").value = ""; $("heightInput").value = "";
      $("imageObjectRotation").value = ""; $("imageObjectOpacity").value = "";
      ["brightness","contrast","saturation","temperature"].forEach(function (key) {
        $(key + "Slider").value = 0; $(key + "Number").value = "0";
        $(key + "Slider").disabled = state.editMode === "lasso";
        $(key + "Number").disabled = state.editMode === "lasso";
      });
      if ($("localAdjustmentHint")) $("localAdjustmentHint").hidden = true;
      if ($("localAdjustmentHint")) $("localAdjustmentHint").classList.remove("is-processing");
      return;
    }
    const localMode = state.editMode === "lasso";
    const localAdjustment = localMode ? activeLocalAdjustment(image) : null;
    const visibleSettings = localAdjustment ? localAdjustment.settings : image.settings;
    const adjustmentInputsEnabled = !localMode || !!localAdjustment;
    $("widthInput").value = image.settings.width;
    $("heightInput").value = image.settings.height;
    const imagePlacement = selectedImagePlacements().find(function (item) { return item.imageId === image.id; }) || currentImagePlacement(image);
    $("imageObjectRotation").value = rotationInputValue(imagePlacement ? imagePlacement.rotation : 0);
    $("imageObjectOpacity").value = Math.round((imagePlacement && Number.isFinite(Number(imagePlacement.opacity)) ? imagePlacement.opacity : 1) * 100);
    $("brightnessSlider").value = visibleSettings.brightness;
    $("contrastSlider").value = visibleSettings.contrast;
    $("saturationSlider").value = visibleSettings.saturation;
    $("temperatureSlider").value = visibleSettings.temperature;
    $("brightnessNumber").value = formatAdjustment(visibleSettings.brightness);
    $("contrastNumber").value = formatAdjustment(visibleSettings.contrast);
    $("saturationNumber").value = formatAdjustment(visibleSettings.saturation);
    $("temperatureNumber").value = formatAdjustment(visibleSettings.temperature);
    ["brightness","contrast","saturation","temperature"].forEach(function (key) {
      $(key + "Slider").disabled = !adjustmentInputsEnabled;
      $(key + "Number").disabled = !adjustmentInputsEnabled;
    });
    const localHint = $("localAdjustmentHint");
    if (localHint) {
      localHint.hidden = !localMode;
      const processing = !!(activeSmartSelectionTask && activeSmartSelectionTask.imageId === image.id);
      localHint.classList.toggle("is-processing", processing);
      localHint.setAttribute("aria-live", "polite");
      localHint.textContent = processing ? "스마트 선택 영역 분석 중…" : (smartSelectionNotice || (localAdjustment ? "선택한 올가미 영역에만 보정 중" : "캔버스에서 올가미 영역을 그리면 해당 부분만 보정돼요."));
    }
    $("aspectLock").classList.toggle("locked", state.locked);
    $("aspectLock").innerHTML = state.locked ? icons.lock : icons.unlock;
  }
  function updateDimensionFields() {
    const image = currentImage();
    if (!image) return;
    $("widthInput").value = image.settings.width;
    $("heightInput").value = image.settings.height;
  }
  function updatePreview() {
    schedulePreferencesSave();
    updateCanvasViewport();
    renderCanvasObjects();
    $("imageList").querySelectorAll("img[data-layer-image]").forEach(function (node) {
      const image = state.images.find(function (entry) { return entry.id === node.dataset.layerImage; });
      if (image) {
        const row = node.closest("[data-object-id]");
        const placement = row && state.objects.find(function (item) { return item.id === row.dataset.objectId; });
        const url = previewImageUrl(image, sharedAdjustmentsForPlacement(placement));
        if (node.getAttribute("src") !== url) node.src = url;
        node.style.filter = previewFilter(image, sharedAdjustmentsForPlacement(placement));
      }
    });
  }
  function updateCanvasViewport() {
    const world = $("boardWorld");
    if (!world) return;
    world.style.left = "calc(50% + " + state.pan.x + "px)";
    world.style.top = "calc(50% + " + state.pan.y + "px)";
    world.style.transform = "scale(" + state.canvasZoom + ")";
    const inverseZoom = 1 / state.canvasZoom;
    world.style.setProperty("--resize-handle-size", (10 * inverseZoom) + "px");
    world.style.setProperty("--edge-hit-size", (14 * inverseZoom) + "px");
    world.style.setProperty("--resize-handle-border", (1.5 * inverseZoom) + "px");
    world.style.setProperty("--resize-handle-radius", inverseZoom + "px");
    world.style.setProperty("--image-selection-outline", (2 * inverseZoom) + "px");
    world.style.setProperty("--selection-label-gap", (10 * inverseZoom) + "px");
    world.style.setProperty("--selection-label-font-size", (12 * inverseZoom) + "px");
    world.style.setProperty("--selection-label-padding-y", (3 * inverseZoom) + "px");
    world.style.setProperty("--selection-label-padding-x", (7 * inverseZoom) + "px");
    world.style.setProperty("--selection-label-radius", (4 * inverseZoom) + "px");
    $("zoomValue").value = Math.round(state.canvasZoom * 100) + "%";
  }
  function zoomToSelection() {
    let targets = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
    if (targets.some(function (item) { return item.type === "auto-frame"; })) targets = allAutoFrameFrames();
    else targets = targets.flatMap(function (item) {
      return MI4MECore.isLogicalLayer(item) ? MI4MECore.childrenOf(state.objects, item.id) : [item];
    });
    if (!targets.length) { showToast("캔버스에서 항목을 먼저 선택해 주세요."); return; }
    const bounds = targets.map(function (item) { return MI4MECore.worldBounds(state.objects, item); });
    const left = Math.min.apply(null, bounds.map(function (box) { return box.left; }));
    const top = Math.min.apply(null, bounds.map(function (box) { return box.top; }));
    const right = Math.max.apply(null, bounds.map(function (box) { return box.right; }));
    const bottom = Math.max.apply(null, bounds.map(function (box) { return box.bottom; }));
    const area = $("canvasArea").getBoundingClientRect();
    state.canvasZoom = Math.max(.08, Math.min(3, (area.width - 100) / Math.max(1, right - left), (area.height - 130) / Math.max(1, bottom - top)));
    state.pan.x = (2000 - (left + right) / 2) * state.canvasZoom;
    state.pan.y = (1500 - (top + bottom) / 2) * state.canvasZoom;
    updateCanvasViewport();
  }
  function zoomCanvasAt(clientX, clientY, deltaY) {
    const area = $("canvasArea");
    const rect = area.getBoundingClientRect();
    const oldZoom = state.canvasZoom;
    const nextZoom = Math.max(.08, Math.min(3, oldZoom * Math.exp(-deltaY * .0015)));
    if (nextZoom === oldZoom) return;
    const offsetX = clientX - rect.left - rect.width / 2;
    const offsetY = clientY - rect.top - rect.height / 2;
    state.pan.x = offsetX - ((offsetX - state.pan.x) / oldZoom) * nextZoom;
    state.pan.y = offsetY - ((offsetY - state.pan.y) / oldZoom) * nextZoom;
    state.canvasZoom = nextZoom;
    updateCanvasViewport();
  }
  function setCanvasZoom(value, clientX, clientY) {
    const area = $("canvasArea");
    const rect = area.getBoundingClientRect();
    const anchorX = Number.isFinite(clientX) ? clientX : rect.left + rect.width / 2;
    const anchorY = Number.isFinite(clientY) ? clientY : rect.top + rect.height / 2;
    const oldZoom = state.canvasZoom;
    const nextZoom = Math.max(.08, Math.min(3, Number(value) || oldZoom));
    if (nextZoom === oldZoom) return;
    const offsetX = anchorX - rect.left - rect.width / 2;
    const offsetY = anchorY - rect.top - rect.height / 2;
    state.pan.x = offsetX - ((offsetX - state.pan.x) / oldZoom) * nextZoom;
    state.pan.y = offsetY - ((offsetY - state.pan.y) / oldZoom) * nextZoom;
    state.canvasZoom = nextZoom;
    updateCanvasViewport();
  }
  function applyZoomInput() {
    const raw = String($("zoomValue").value).replace(/%/g, "").trim();
    const value = Number(raw);
    if (!Number.isFinite(value)) { updateCanvasViewport(); return; }
    setCanvasZoom(value / 100);
  }
  function rotationHandleMarkup(item, label) {
    return '<button type="button" class="rotation-handle" data-object-rotate data-object-id="' + item.id + '" aria-label="' + label + '" title="드래그하여 회전 · 두 번 클릭하여 각도 입력"><span class="rotation-handle-visual" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 6A4.8 4.8 0 1 0 12 11M12.5 2.5V6h-3.5"/></svg></span></button>';
  }
  function rotationDisplay(value) { return String(Math.round((Number(value) || 0) * 10) / 10); }
  function rotationInputValue(value) {
    const raw = String(Number(value) || 0);
    if (!raw.includes("e")) return raw;
    const parts = raw.toLowerCase().split("e"), sign = parts[0][0] === "-" ? "-" : "";
    const digits = parts[0].replace("-", "").replace(".", ""), point = parts[0].replace("-", "").split(".")[0].length + Number(parts[1]);
    return sign + (point <= 0 ? "0." + "0".repeat(-point) + digits : point >= digits.length ? digits + "0".repeat(point - digits.length) : digits.slice(0, point) + "." + digits.slice(point));
  }
  function positionRotationPopup(node, clientX, clientY) {
    const area = $("canvasArea").getBoundingClientRect();
    const width = node.offsetWidth || 86, height = node.offsetHeight || 32;
    let x = clientX - area.left + 14, y = clientY - area.top - height / 2;
    if (x + width > area.width - 4) x = clientX - area.left - width - 14;
    node.style.left = Math.max(4, Math.min(area.width - width - 4, x)) + "px";
    node.style.top = Math.max(4, Math.min(area.height - height - 4, y)) + "px";
  }
  function openRotationEditor(handle) {
    const item = state.objects.find(function (entry) { return entry.id === handle.dataset.objectId; });
    if (!item || !MI4MECore.canInteract(state.objects, item.id)) return;
    if (rotationEditId) finishRotationEditor(true);
    rotationEditId = item.id;
    const editor = $("rotationEditor"), input = $("rotationAngleInput"), rect = handle.getBoundingClientRect();
    input.value = rotationInputValue(item.rotation); input.setAttribute("aria-invalid", "false");
    editor.hidden = false;
    positionRotationPopup(editor, rect.left + rect.width / 2, rect.top + rect.height / 2);
    input.focus(); input.select();
  }
  function finishRotationEditor(commit, keepInvalid) {
    if (!rotationEditId) return;
    const input = $("rotationAngleInput"), angle = MI4MECore.parseRotationAngle(input.value);
    if (commit && angle === null && keepInvalid) {
      input.setAttribute("aria-invalid", "true"); input.focus(); return;
    }
    const id = rotationEditId;
    rotationEditId = null; $("rotationEditor").hidden = true;
    const item = state.objects.find(function (entry) { return entry.id === id; });
    if (commit && angle !== null && item && MI4MECore.canInteract(state.objects, id) && item.rotation !== angle) {
      beginHistoryTransaction(); item.rotation = angle; renderAll(); commitHistoryTransaction();
      updateStatus("개체 회전됨");
    }
  }
  function showRotationReadout(angle, clientX, clientY) {
    const node = $("rotationReadout");
    node.textContent = rotationDisplay(angle) + "°"; node.hidden = false;
    positionRotationPopup(node, clientX, clientY);
  }
  function canvasObjectMarkup(item) {
    if (MI4MECore.isLogicalLayer(item)) {
      return item.visible === false ? "" : MI4MECore.childrenOf(state.objects, item.id).map(canvasObjectMarkup).join("");
    }
    let selected = state.selectedObjectIds.includes(item.id) || (item.type === "image" && !state.selectedObjectIds.length && state.selectedIds.includes(item.imageId));
    if (!item.visible) return "";
    const style = 'left:' + item.x + 'px;top:' + item.y + 'px;width:' + item.width + 'px;height:' + item.height + 'px;transform:rotate(' + (Number(item.rotation) || 0) + 'deg);opacity:' + (Number.isFinite(Number(item.opacity)) ? item.opacity : 1) + ';';
    const childItems = MI4MECore.childrenOf(state.objects, item.id);
    if (item.type === "frame") {
      const frameChildren = childItems.map(canvasObjectMarkup).join("");
      const cropActive = state.editMode === "crop" && state.cropFrameId === item.id;
      const handles = selected && !item.locked ? ["nw","ne","sw","se"].map(function (corner) { return '<button type="button" class="object-resize-handle resize-' + corner + '" data-object-resize="' + corner + '" data-object-id="' + item.id + '" aria-label="프레임 크기 조절"></button>'; }).join("") + rotationHandleMarkup(item, "프레임 회전") : "";
      const frameStyle = style + 'background-color:' + (item.backgroundColor || "#ffffff") + ';';
      return '<div class="canvas-object board-frame ' + (selected ? "selected " : "") + (item.locked ? "locked " : "") + (cropActive ? "crop-editing " : "") + '" data-object-id="' + item.id + '" style="' + frameStyle + '"><div class="frame-viewport">' + frameChildren + workspaceWatermark(item) + '</div>' + handles +
        (cropActive ? '<div class="frame-crop-mask" aria-hidden="true"></div>' : "") +
        '<div class="frame-object-label">' + escapeHtml(item.name) + '<span class="frame-object-size">' + item.width + ' × ' + item.height + '</span></div></div>';
    }
    const children = childItems.map(canvasObjectMarkup).join("");
    if (item.type === "group") {
      const handles = selected && !item.locked ? ["nw","ne","sw","se"].map(function (corner) { return '<button type="button" class="object-resize-handle resize-' + corner + '" data-object-resize="' + corner + '" data-object-id="' + item.id + '" aria-label="그룹 크기 조절"></button>'; }).join("") + rotationHandleMarkup(item, "그룹 회전") : "";
      return '<div class="canvas-object canvas-group ' + (selected ? "selected " : "") + (item.locked ? "locked" : "") + '" data-object-id="' + item.id + '" style="' + style + '"><div class="group-contents">' + children + '</div>' + handles + '</div>';
    }
    if (item.type === "image") {
      const image = state.images.find(function (entry) { return entry.id === item.imageId; });
      if (!image) return "";
      let cropActive = state.editMode === "crop" && state.cropImageObjectId === item.id;
      const deepActive = selected && state.deepSelectionId === item.id;
      const overlayItem = imageSelectionOverlayItem();
      if (overlayItem && overlayItem.id === item.id) { selected = false; cropActive = false; }
      const adjustments = image.localAdjustments || [];
      const sessionAdjustments = adjustments.filter(function (adjustment) { return lassoSessionAdjustmentIds.has(adjustment.id); });
      const imagePreviewUrl = previewImageUrl(image, sharedAdjustmentsForPlacement(item));
      const boundaries = state.editMode === "lasso" && image.id === state.activeId && sessionAdjustments.length
        ? '<svg class="adjustment-boundaries" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + sessionAdjustments.map(function (adjustment) {
          const points = (adjustment.displayPolygon || adjustment.polygon || []).map(function (point) { return (point.x * 100).toFixed(2) + "," + (point.y * 100).toFixed(2); }).join(" ");
          return '<polygon class="adjustment-boundary ' + (adjustment.id === state.activeLocalAdjustmentId ? "active" : "") + '" points="' + points + '"></polygon>';
        }).join("") + '</svg>' : "";
      const handles = (cropActive ? ["nw","ne","sw","se"].map(function (corner) {
        return '<button type="button" class="image-resize-handle resize-' + corner + '" data-crop-resize="' + corner + '" data-object-id="' + item.id + '" aria-label="크롭 이미지 크기 조절"></button>';
      }).join("") : (selected && !item.locked && (!MI4MECore.parentId(item) || deepActive) ? ["nw","ne","sw","se"].map(function (corner) {
        return '<button type="button" class="image-resize-handle resize-' + corner + '" data-image-resize="' + corner + '" data-object-id="' + item.id + '" aria-label="이미지 크기 조절"></button>';
      }).join("") : "")) + (selected && (!MI4MECore.parentId(item) || deepActive) && !item.locked && !cropActive ? rotationHandleMarkup(item, "이미지 회전") : "");
      const edges = selected && !item.locked && !cropActive && (!MI4MECore.parentId(item) || deepActive) ? imageResizeEdges(item) : "";
      const dimensions = selected && (!MI4MECore.parentId(item) || deepActive)
        ? '<span class="image-selection-size">' + Math.round(state.imageEditId === item.id ? item.width : image.settings.width) + " × " + Math.round(state.imageEditId === item.id ? item.height : image.settings.height) + "</span>"
        : "";
      const flip = 'scale(' + (item.flipX ? -1 : 1) + ',' + (item.flipY ? -1 : 1) + ')';
      const fitMode = state.imageEditId === item.id && item.fillMode !== "tile" ? "stretch" : (item.fillMode || (MI4MECore.parentId(item) ? "cover" : "original"));
      const tileBackground = (fitMode === "tile" ? 'background-image:url(' + imagePreviewUrl + ');' : "") +
        'filter:' + previewFilter(image, sharedAdjustmentsForPlacement(item)) + ';';
      const imageTransform = flip + " rotate(" + (Number(item.imageRotation) || 0) + "deg)";
      const pixels = item.cropRect ? imageCropMarkup(item.cropRect, imagePreviewUrl, image.name, imageTransform) :
        '<img class="image-base" style="transform:' + imageTransform + ';" draggable="false" src="' + imagePreviewUrl + '" alt="' + escapeHtml(image.name) + '">';
      return '<div class="canvas-object canvas-image-item ' + (selected ? "selected " : "") + (item.locked ? "locked " : "") + (cropActive ? "crop-image-active" : "") + '" data-object-id="' + item.id + '" style="' + style + '" title="' + escapeHtml(image.name) + '"><div class="image-pixel-stack fit-' + escapeHtml(item.cropRect ? "stretch" : fitMode) + '" style="' + tileBackground + '">' + pixels + '</div>' + workspaceWatermark(item) + boundaries + edges + handles + dimensions + "</div>";
    }
    if (item.type === "line" || item.type === "arrow") {
      const markerId = "arrow-" + item.id.replace(/[^a-zA-Z0-9_-]/g, "");
      const marker = item.type === "arrow" ? '<defs><marker id="' + markerId + '" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z"/></marker></defs>' : "";
      return '<div class="canvas-object canvas-line-object ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '"><svg viewBox="0 0 ' + Math.max(1,item.width) + ' ' + Math.max(1,item.height) + '" preserveAspectRatio="none">' + marker + '<line x1="1" y1="1" x2="' + Math.max(1,item.width - 1) + '" y2="' + Math.max(1,item.height - 1) + '" ' + (item.type === "arrow" ? 'marker-end="url(#' + markerId + ')"' : "") + '/></svg></div>';
    }
    if (item.type === "pen") {
      const points = (item.points || []).map(function (point) { return point.x + "," + point.y; }).join(" ");
      return '<div class="canvas-object canvas-pen-object ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '"><svg viewBox="0 0 ' + Math.max(1,item.width) + ' ' + Math.max(1,item.height) + '"><polyline points="' + points + '"/></svg></div>';
    }
    if (item.type === "text") {
      return '<div class="canvas-object canvas-text-object ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '">' + escapeHtml(item.text) + '</div>';
    }
      const handles = selected && !item.locked ? ["nw","ne","sw","se"].map(function (corner) { return '<button type="button" class="object-resize-handle resize-' + corner + '" data-object-resize="' + corner + '" data-object-id="' + item.id + '" aria-label="개체 크기 조절"></button>'; }).join("") + rotationHandleMarkup(item, "개체 회전") : "";
      return '<div class="canvas-object canvas-shape shape-' + item.type + ' ' + (selected ? "selected " : "") + (item.locked ? "locked" : "") + '" data-object-id="' + item.id + '" style="' + style + '">' + children + handles + '</div>';
  }
  function imageCropMarkup(crop, url, name, transform) {
    const style = "left:" + (-crop.x / crop.width * 100) + "%;top:" + (-crop.y / crop.height * 100) + "%;width:" + (100 / crop.width) + "%;height:" + (100 / crop.height) + "%;";
    return '<div class="image-crop-window" style="transform:' + transform + '"><img class="image-base" style="' + style + '" draggable="false" src="' + url + '" alt="' + escapeHtml(name) + '"></div>';
  }
  function imageResizeEdges(item) {
    return ["w","e","n","s"].map(function (edge) {
      return '<span class="image-resize-edge edge-' + edge + '" data-image-resize="' + edge + '" data-object-id="' + item.id + '" aria-hidden="true"></span>';
    }).join("");
  }
  function imageSelectionOverlayItem() {
    if (state.selectedObjectIds.length !== 1) return null;
    const item = state.objects.find(function (entry) { return entry.id === state.selectedObjectIds[0] && entry.type === "image"; });
    if (!item || !MI4MECore.ancestors(state.objects, item.id).some(function (parent) { return parent.type === "frame"; })) return null;
    return state.imageEditId === item.id || state.deepSelectionId === item.id || state.cropImageObjectId === item.id ? item : null;
  }
  function imageSelectionOverlayMarkup() {
    const item = imageSelectionOverlayItem();
    if (!item) return "";
    const matrix = MI4MECore.worldMatrix(state.objects, item.id);
    const crop = state.editMode === "crop" && state.cropImageObjectId === item.id;
    const handles = item.locked ? "" : ["nw","ne","sw","se"].map(function (corner) {
      return '<button type="button" class="image-resize-handle resize-' + corner + '" ' + (crop ? "data-crop-resize" : "data-image-resize") + '="' + corner + '" data-object-id="' + item.id + '" aria-label="이미지 크기 조절"></button>';
    }).join("");
    const rotate = !crop && !item.locked ? rotationHandleMarkup(item, "이미지 회전") : "";
    return '<div class="canvas-object image-edit-selection" data-object-id="' + item.id + '" style="width:' + item.width + 'px;height:' + item.height + 'px;transform:matrix(' + matrix.join(",") + ');">' +
      (!crop && !item.locked ? imageResizeEdges(item) : "") + handles + rotate + '<span class="image-selection-size">' + Math.round(item.width) + " × " + Math.round(item.height) + '</span></div>';
  }
  function renderCanvasObjects() {
    const world = $("boardWorld");
    if (!world) return;
    const roots = MI4MECore.roots(state.objects).filter(function (item) { return item.visible; });
    const orderedRoots = roots.filter(function (item) { return item.id !== AUTO_FRAME_ID; }).concat(roots.filter(function (item) { return item.id === AUTO_FRAME_ID; }));
    world.innerHTML = orderedRoots.map(function (item) {
      if (!MI4MECore.isLogicalLayer(item)) return canvasObjectMarkup(item);
      return MI4MECore.childrenOf(state.objects, item.id).filter(function (child) { return child.visible; }).map(canvasObjectMarkup).join("");
    }).join("") + imageSelectionOverlayMarkup();
    renderBatchStrip();
  }
  function selectedWorkspaceLayer() {
    if (state.selectedObjectIds.length !== 1) return null;
    return state.objects.find(function (item) {
      return item.id === state.selectedObjectIds[0] && item.type === "workspace-layer" && MI4MECore.canInteract(state.objects, item.id);
    }) || null;
  }
  function selectedWorkspaceLayerForProperties() {
    if (state.selectedObjectIds.length !== 1) return null;
    return state.objects.find(function (item) {
      return item.id === state.selectedObjectIds[0] && item.type === "workspace-layer";
    }) || null;
  }
  function highestEligibleWorkspaceLayer() {
    const entry = getLayerEntries().find(function (candidate) {
      return candidate.type === "workspace-layer" && candidate.object &&
        MI4MECore.canInteract(state.objects, candidate.object.id) &&
        MI4MECore.isVisible(state.objects, candidate.object);
    });
    return entry ? entry.object : createWorkspaceLayer();
  }
  function createWorkspaceLayer() {
    if (state.editMode === "crop") exitCropMode();
    if (state.editMode === "lasso") exitLassoMode();
    setActiveTool("select");
    captureHistory();
    const layer = MI4MECore.normalizeObject({ id: id(), type: "workspace-layer", name: MI4MECore.nextWorkspaceLayerName(state.objects) });
    state.objects.push(layer);
    state.selectedObjectIds = [layer.id]; state.selectedIds = []; state.activeId = null;
    state.deepSelectionId = null; state.imageEditId = null;
    renderAll();
    return layer;
  }
  function addCanvasObject(item) {
    item.id = item.id || id();
    const layer = selectedWorkspaceLayer();
    if (layer && !item.parentId) item.parentId = layer.id;
    item = MI4MECore.normalizeObject(item);
    captureHistory();
    state.objects.push(item);
    state.selectedObjectIds = [item.id];
    if (item.type === "image" && item.imageId) {
      state.selectedIds = [item.imageId];
      state.activeId = item.imageId;
    } else {
      state.selectedIds = [];
      state.activeId = null;
    }
    renderAll();
    return item;
  }
  function addFrame(width, height, name, point) {
    const index = state.objects.filter(function (item) { return item.type === "frame"; }).length;
    const centerX = 2000 - state.pan.x / state.canvasZoom;
    const centerY = 1500 - state.pan.y / state.canvasZoom;
    const frame = {
      type: "frame", name: MI4MECore.nextFrameName(state.objects), width: Math.round(width), height: Math.round(height),
      x: point ? Math.round(point.x) : Math.round(centerX - width / 2 + (index % 3) * 42),
      y: point ? Math.round(point.y) : Math.round(centerY - height / 2 + (index % 3) * 42),
      parentId: null, sizeMode: "independent", aspectRatio: width / height, layoutManaged: false
    };
    state.lastFramePreset = { name: frame.name, width: frame.width, height: frame.height };
    setActiveTool("frame");
    addCanvasObject(frame);
    setActiveTool("select");
    updateStatus("프레임 추가됨");
  }
  function reflowAutoFrames() {
    const frames = autoFrameChildren();
    const managed = frames.filter(function (frame) { return frame.layoutManaged !== false && !MI4MECore.isLocked(state.objects, frame.id); });
    if (!managed.length) return;
    const fixed = frames.filter(function (frame) { return frame.layoutManaged === false || MI4MECore.isLocked(state.objects, frame.id); });
    const placed = [];
    const origin = autoFrameLayoutOrigin();
    const gap = Math.max(0, Number(state.autoFrame.frameSpacing) || 0);
    managed.forEach(function (frame, index) {
      const column = index % 2;
      let row = Math.floor(index / 2);
      const x = origin.x + column * (frame.width + gap);
      let y = origin.y + row * (frame.height + gap);
      let attempts = 0;
      while (attempts++ < 1000 && fixed.concat(placed).some(function (other) {
        return x < other.x + other.width + gap && x + frame.width + gap > other.x && y < other.y + other.height + gap && y + frame.height + gap > other.y;
      })) {
        row++;
        y = origin.y + row * (frame.height + gap);
      }
      frame.x = Math.round(x); frame.y = Math.round(y);
      placed.push(frame);
    });
  }
  function syncLinkedAutoFrames() {
    MI4MECore.resizeLinkedFrames(state.objects, state.images, AUTO_FRAME_ID, state.autoFrame.defaultWidth, state.autoFrame.defaultHeight, state.autoFrame.defaultFitMode);
    reflowAutoFrames();
  }
  function setAutoFrameSize(width, height) {
    if (isAutoLayerLocked()) return;
    const nextWidth = Math.max(1, Math.min(10000, Math.round(Number(width) || state.autoFrame.defaultWidth)));
    const nextHeight = Math.max(1, Math.min(10000, Math.round(Number(height) || state.autoFrame.defaultHeight)));
    state.autoFrame.defaultWidth = nextWidth;
    state.autoFrame.defaultHeight = nextHeight;
    state.autoFrame.aspectRatio = state.autoFrame.aspectLocked
      ? ratioLabel(state.autoFrame.lockedRatio, 1)
      : ratioLabel(nextWidth, nextHeight);
    syncLinkedAutoFrames();
  }
  function updateAutoFrameDimensionInput(key, raw) {
    const value = Number(String(raw).trim());
    if (!Number.isInteger(value) || value < 1 || value > 10000) return;
    const ratio = state.autoFrame.aspectLocked ? state.autoFrame.lockedRatio : state.autoFrame.defaultWidth / Math.max(1, state.autoFrame.defaultHeight);
    let width = state.autoFrame.defaultWidth, height = state.autoFrame.defaultHeight;
    if (key === "width") {
      width = Math.min(10000, value);
      if (state.autoFrame.aspectLocked) height = Math.round(width / ratio);
    } else {
      height = Math.min(10000, value);
      if (state.autoFrame.aspectLocked) width = Math.round(height * ratio);
    }
    if (width < 1 || height < 1 || width > 10000 || height > 10000) return;
    setAutoFrameSize(width, height);
    renderAll();
  }
  function linkAutoFrameChild(frame, linked) {
    if (!frame || frame.type !== "frame" || !isInAutoFrame(frame)) return false;
    captureHistory();
    const changed = MI4MECore.setFrameLink(state.objects, state.images, frame.id, AUTO_FRAME_ID, linked, state.autoFrame.defaultWidth, state.autoFrame.defaultHeight, state.autoFrame.defaultFitMode);
    if (changed && linked) reflowAutoFrames();
    renderAll();
    return changed;
  }
  function updatePlacementFocalPoint(item) {
    if (!item || item.type !== "image") return;
    const frame = state.objects.find(function (entry) { return entry.id === MI4MECore.parentId(item) && entry.type === "frame"; });
    if (!frame) return;
    const localCenter = MI4MECore.transformPoint(MI4MECore.invert(MI4MECore.localMatrix(item)), { x: frame.width / 2, y: frame.height / 2 });
    item.focalPoint = {
      x: Math.max(0, Math.min(1, localCenter.x / Math.max(1, item.width))),
      y: Math.max(0, Math.min(1, localCenter.y / Math.max(1, item.height)))
    };
    item.autoFit = false;
  }
  function replaceFrameImage(image, frame, placement) {
    if (!image || !frame || !placement) return;
    const previousImageId = placement.imageId;
    const mode = placement.fillMode || (frame.sizeMode === "linked" ? state.autoFrame.defaultFitMode : "cover");
    const scale = (mode === "contain" ? Math.min : Math.max)(frame.width / image.width, frame.height / image.height);
    placement.imageId = image.id;
    delete placement.cropRect;
    placement.name = image.name;
    placement.fillMode = mode;
    placement.width = mode === "contain" ? frame.width : image.width * scale;
    placement.height = mode === "contain" ? frame.height : image.height * scale;
    placement.x = (frame.width - placement.width) / 2;
    placement.y = (frame.height - placement.height) / 2;
    placement.pixelScale = scale;
    placement.autoFit = true;
    placement.focalPoint = { x: 0.5, y: 0.5 };
    image.settings.width = frame.width;
    image.settings.height = frame.height;
    image.localAdjustments = [];
    if (!state.objects.some(function (item) { return item.type === "image" && item.imageId === previousImageId; })) {
      const previous = state.images.find(function (entry) { return entry.id === previousImageId; });
      if (previous && previous.objectUrl) URL.revokeObjectURL(previous.objectUrl);
      state.images = state.images.filter(function (entry) { return entry.id !== previousImageId; });
    }
  }
  function createFrameForImage(image, existingFrame, placementIndex) {
    ensureAutoFrameNode();
    const frameWidth = existingFrame ? existingFrame.width : state.autoFrame.defaultWidth;
    const frameHeight = existingFrame ? existingFrame.height : state.autoFrame.defaultHeight;
    let frame = existingFrame;
    if (!frame) {
      const frameIndex = autoFrameChildren().length;
      const column = frameIndex % 2;
      const row = Math.floor(frameIndex / 2);
      const origin = autoFrameLayoutOrigin();
      const spacing = Math.max(0, Number(state.autoFrame.frameSpacing) || 0);
      frame = MI4MECore.normalizeObject({
        id: id(), type: "frame", name: MI4MECore.nextFrameName(state.objects), width: frameWidth, height: frameHeight, parentId: AUTO_FRAME_ID,
        sizeMode: "linked", aspectRatio: frameWidth / frameHeight, layoutManaged: true,
        x: Math.round(origin.x + column * (frameWidth + spacing)), y: Math.round(origin.y + row * (frameHeight + spacing))
      });
      state.objects.push(frame);
    }
    image.settings.width = frameWidth;
    image.settings.height = frameHeight;
    image.localAdjustments = image.localAdjustments || [];
    const fillMode = existingFrame ? "cover" : state.autoFrame.defaultFitMode;
    const scale = (fillMode === "contain" ? Math.min : Math.max)(frameWidth / image.width, frameHeight / image.height);
    const width = fillMode === "contain" ? frameWidth : image.width * scale;
    const height = fillMode === "contain" ? frameHeight : image.height * scale;
    const placement = MI4MECore.normalizeObject({
      id: id(), type: "image", imageId: image.id, parentId: frame.id, parentFrameId: frame.id, name: image.name,
      x: (frameWidth - width) / 2, y: (frameHeight - height) / 2,
      width: width, height: height, pixelScale: scale, fillMode: fillMode, autoFit: true, focalPoint: { x: 0.5, y: 0.5 }, placementIndex: placementIndex || 0
    });
    state.objects.push(placement);
    return { frame: frame, placement: placement };
  }
  function createWorkspaceImage(image, layer) {
    const existing = MI4MECore.childrenOf(state.objects, layer.id);
    const centerX = 2000 - state.pan.x / state.canvasZoom, centerY = 1500 - state.pan.y / state.canvasZoom;
    const right = existing.length ? Math.max.apply(null, existing.map(function (item) { return MI4MECore.worldBounds(state.objects, item).right; })) : null;
    const placement = MI4MECore.normalizeObject({ id: id(), type: "image", imageId: image.id, name: image.name,
      parentId: layer.id, x: Math.round(right === null ? centerX - image.width / 2 : right + 40),
      y: Math.round(centerY - image.height / 2), width: image.width, height: image.height,
      fillMode: "original", autoFit: false, pixelScale: 1 });
    state.objects.push(placement);
    return placement;
  }
  function enterCropMode(frameId, imageObjectId) {
    const placement = state.objects.find(function (item) { return item.id === imageObjectId && item.type === "image"; });
    const frame = state.objects.find(function (item) { return item.id === frameId && item.type === "frame"; });
    if (!placement || !frame) return;
    state.editMode = "crop";
    state.activeTool = "select";
    state.cropFrameId = frameId;
    state.cropImageObjectId = imageObjectId;
    state.activeId = placement.imageId;
    state.selectedIds = [placement.imageId];
    state.selectedObjectIds = [placement.id];
    setActiveTool("select");
    renderAll();
  }
  function exitCropMode() {
    if (state.editMode !== "crop") return;
    commitHistoryTransaction();
    const placement = state.objects.find(function (item) { return item.id === state.cropImageObjectId; });
    if (placement) {
      state.activeId = placement.imageId;
      state.selectedIds = [placement.imageId];
      state.selectedObjectIds = [placement.id];
    }
    state.editMode = "select";
    state.cropFrameId = null;
    state.cropImageObjectId = null;
    setActiveTool("select");
  }
  function exitLassoMode() {
    if (state.editMode !== "lasso" && state.activeTool !== "lasso") return;
    setActiveTool("select");
  }
  function renderSelectionToolButton() {
    const lassoActive = state.activeTool === "lasso";
    setIcon("selectToolIcon", lassoActive ? "lasso" : "pointer");
    const button = $("selectToolButton");
    button.setAttribute("aria-label", lassoActive ? "올가미 선택 도구" : "선택 도구");
    button.title = lassoActive ? "올가미 선택 도구 (L)" : "선택 도구 (V)";
  }
  function setActiveTool(tool) {
    if (state.editMode === "lasso" && tool !== "lasso") {
      resetLassoSession();
      state.editMode = "select";
    }
    if (tool !== "select") state.imageEditId = null;
    if (tool !== "select" && state.editMode === "crop") {
      commitHistoryTransaction();
      state.editMode = "select";
      state.cropFrameId = null;
      state.cropImageObjectId = null;
    }
    if (tool === "lasso") {
      const image = currentImage();
      if (!image) {
        showToast("올가미 보정을 적용할 이미지를 먼저 선택해 주세요.");
        tool = "select";
        if (state.editMode === "lasso") resetLassoSession();
        if (state.editMode !== "crop") { state.editMode = "select"; state.activeLocalAdjustmentId = null; }
      } else {
        if (state.editMode !== "lasso" || state.activeTool !== "lasso") {
          resetLassoSession();
          state.activeLocalAdjustmentId = null;
        }
        state.editMode = "lasso";
      }
    } else if (state.editMode !== "crop") {
      state.editMode = "select";
      state.activeLocalAdjustmentId = null;
    }
    state.activeTool = tool;
    renderSelectionToolButton();
    closeToolMenu();
    const canvas = $("canvasArea");
    Array.from(canvas.classList).filter(function (name) { return name.indexOf("tool-") === 0; }).forEach(function (name) { canvas.classList.remove(name); });
    canvas.classList.add("tool-" + tool);
    canvas.classList.toggle("mode-crop", state.editMode === "crop");
    canvas.classList.toggle("mode-lasso", state.editMode === "lasso");
    $("selectToolButton").classList.toggle("active", tool === "select" || tool === "lasso" || tool === "scale");
    $("frameToolButton").classList.toggle("active", tool === "frame");
    $("shapeToolButton").classList.toggle("active", ["rect","line","arrow","ellipse"].includes(tool));
    $("penToolButton").classList.toggle("active", tool === "pen");
    $("textToolButton").classList.toggle("active", tool === "text");
    setIcon("shapeToolIcon", ["rect","line","arrow","ellipse"].includes(tool) ? tool : "rect");
    renderProperties();
    updatePreview();
  }
  function menuItem(action, label, iconName, shortcut, active) {
    return '<button class="tool-menu-item ' + (active ? "active" : "") + '" role="menuitem" data-action="' + action + '"><span>' + icons[iconName] + '</span><span>' + label + '</span>' + (shortcut ? '<kbd>' + shortcut + '</kbd>' : "") + '</button>';
  }
  function openToolMenu(type, caret) {
    const menu = $("toolMenu");
    let html = "";
    if (type === "select") {
      html = menuItem("tool:select","선택","pointer","V",state.activeTool === "select") + menuItem("tool:lasso","올가미 선택","lasso","L",state.activeTool === "lasso");
    } else if (type === "frame") {
      html = menuItem("frame:슬라이드 16:9:1920:1080","슬라이드 16:9","frame","",false) + menuItem("frame:Desktop:1440:900","Desktop","frame","",false) + menuItem("frame:A4 세로:794:1123","A4 세로","frame","",false);
    } else {
      html = menuItem("tool:rect","직사각형","rect","R",state.activeTool === "rect") + menuItem("tool:line","선","line","",state.activeTool === "line") + menuItem("tool:arrow","화살표","arrow","Shift+L",state.activeTool === "arrow") + menuItem("tool:ellipse","타원","ellipse","O",state.activeTool === "ellipse");
    }
    menu.innerHTML = html;
    menu.hidden = false;
    document.querySelectorAll(".tool-caret").forEach(function (button) { button.classList.toggle("open", button === caret); });
    const areaRect = $("canvasArea").getBoundingClientRect();
    const caretRect = caret.getBoundingClientRect();
    const left = Math.max(10, Math.min(caretRect.left - areaRect.left - 30, areaRect.width - 250));
    menu.style.left = left + "px";
  }
  function closeToolMenu() {
    const menu = $("toolMenu");
    if (menu) menu.hidden = true;
    document.querySelectorAll(".tool-caret.open").forEach(function (button) { button.classList.remove("open"); });
  }
  function fitCanvasToContent(objectIds) {
    const focusIds = objectIds && objectIds.length ? new Set(objectIds) : null;
    const items = state.objects.filter(function (item) {
      const parent = state.objects.find(function (entry) { return entry.id === MI4MECore.parentId(item); });
      return item.type !== "pen" && !MI4MECore.isLogicalLayer(item) && (!parent || MI4MECore.isLogicalLayer(parent)) && MI4MECore.isVisible(state.objects, item) && (!focusIds || focusIds.has(item.id));
    });
    if (!items.length) { state.canvasZoom = .4; state.pan = { x: 0, y: 0 }; updateCanvasViewport(); return; }
    const bounds = items.map(function (item) { return MI4MECore.worldBounds(state.objects, item); });
    const minX = Math.min.apply(null, bounds.map(function (box) { return box.left; }));
    const minY = Math.min.apply(null, bounds.map(function (box) { return box.top; }));
    const maxX = Math.max.apply(null, bounds.map(function (box) { return box.right; }));
    const maxY = Math.max.apply(null, bounds.map(function (box) { return box.bottom; }));
    const area = $("canvasArea").getBoundingClientRect();
    const boundsWidth = Math.max(200, maxX - minX);
    const boundsHeight = Math.max(160, maxY - minY);
    state.canvasZoom = Math.max(.08, Math.min(3, (area.width - 100) / boundsWidth, (area.height - 130) / boundsHeight));
    state.pan.x = (2000 - (minX + maxX) / 2) * state.canvasZoom;
    state.pan.y = (1500 - (minY + maxY) / 2) * state.canvasZoom;
    updateCanvasViewport();
  }
  function worldPoint(clientX, clientY) {
    const rect = $("boardWorld").getBoundingClientRect();
    return { x: (clientX - rect.left) / state.canvasZoom, y: (clientY - rect.top) / state.canvasZoom };
  }
  function selectCanvasObject(objectId, additive, deep, preserveLayerRows) {
    let object = state.objects.find(function (item) { return item.id === objectId; });
    if (!object) return;
    if (state.imageEditId && (objectId !== state.imageEditId || additive)) state.imageEditId = null;
    if (object.type === "auto-frame") {
      state.selectedObjectIds = [AUTO_FRAME_ID];
      state.selectedIds = [];
      state.activeId = null;
      state.deepSelectionId = null;
      renderAll(preserveLayerRows);
      return;
    }
    if (!MI4MECore.canInteract(state.objects, objectId)) return;
    if (state.editMode === "select" && !deep) {
      const parent = selectableParent(object);
      if (parent) { object = parent; objectId = parent.id; }
    }
    if (additive) {
      const next = new Set(state.selectedObjectIds.filter(function (selectedId) { return selectedId !== AUTO_FRAME_ID; }));
      if (next.has(objectId)) next.delete(objectId); else next.add(objectId);
      state.selectedObjectIds = Array.from(next);
    } else {
      state.selectedObjectIds = [objectId];
    }
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = object.type === "image" ? object.imageId : (state.selectedIds[0] || null);
    state.deepSelectionId = deep ? object.id : null;
    renderAll(preserveLayerRows);
  }
  function enterImageEdit(placement) {
    if (!placement || !MI4MECore.canInteract(state.objects, placement.id)) return;
    if (state.imageEditId === placement.id) return;
    if (state.editMode === "crop") exitCropMode();
    if (state.activeTool !== "select" || state.editMode !== "select") setActiveTool("select");
    const image = state.images.find(function (record) { return record.id === placement.imageId; });
    if (!image) return;
    // Older contain placements store the frame-sized box. Show the actual image bounds.
    if (placement.fillMode === "contain" && image.width && image.height) {
      const scale = Math.min(placement.width / image.width, placement.height / image.height);
      const width = image.width * scale, height = image.height * scale;
      placement.x += (placement.width - width) / 2; placement.y += (placement.height - height) / 2;
      placement.width = width; placement.height = height; placement.pixelScale = scale;
    }
    state.imageEditId = placement.id;
    MI4MECore.ancestors(state.objects, placement.id).forEach(function (parent) { state.collapsedLayers.delete(parent.id); });
    selectCanvasObject(placement.id, false, true);
    updateStatus("이미지 편집 중 · Esc로 종료");
  }
  function exitImageEdit() {
    if (!state.imageEditId) return;
    const placement = state.objects.find(function (item) { return item.id === state.imageEditId; });
    const parent = placement && selectableParent(placement);
    state.imageEditId = null;
    lastImageClick = null;
    if (parent) selectCanvasObject(parent.id, false, true);
    else renderAll();
    updateStatus("브라우저에서 작업 중");
  }
  function applyImageFillMode(item, mode) {
    if (!item || item.type !== "image") return;
    item.fillMode = mode;
    delete item.cropRect;
    const image = state.images.find(function (entry) { return entry.id === item.imageId; });
    const parent = state.objects.find(function (entry) { return entry.id === MI4MECore.parentId(item); });
    if (!image || !parent || parent.type !== "frame") { renderAll(); return; }
    if (mode === "cover") {
      const scale = Math.max(parent.width / image.width, parent.height / image.height);
      item.width = image.width * scale; item.height = image.height * scale;
      item.x = (parent.width - item.width) / 2; item.y = (parent.height - item.height) / 2;
      item.pixelScale = scale;
    } else if (mode === "contain" || mode === "tile") {
      item.x = 0; item.y = 0; item.width = parent.width; item.height = parent.height;
    } else if (mode === "original") {
      item.width = image.width; item.height = image.height;
      item.x = (parent.width - image.width) / 2; item.y = (parent.height - image.height) / 2;
      item.pixelScale = 1;
    }
    renderAll();
  }
  function setCanvasSelection(objectIds, additive) {
    if (!objectIds.includes(state.imageEditId) || additive) state.imageEditId = null;
    const next = new Set(additive ? state.selectedObjectIds.filter(function (id) { return id !== AUTO_FRAME_ID; }) : []);
    objectIds.forEach(function (objectId) {
      const object = state.objects.find(function (item) { return item.id === objectId; });
      if (!object || (object.type !== "auto-frame" && !MI4MECore.canInteract(state.objects, object.id))) return;
      next.add(objectId);
    });
    state.selectedObjectIds = Array.from(next);
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = state.selectedIds[0] || null;
    state.deepSelectionId = null;
    renderAll();
  }
  function drawObject(type, start, end, points) {
    const minX = Math.min(start.x, end.x), minY = Math.min(start.y, end.y);
    const width = Math.max(1, Math.abs(end.x - start.x)), height = Math.max(1, Math.abs(end.y - start.y));
    if (type === "frame") {
      const frameWidth = width < 32 ? state.lastFramePreset.width : width;
      const frameHeight = height < 32 ? state.lastFramePreset.height : height;
      const framePoint = width < 32 ? { x: start.x - frameWidth / 2, y: start.y - frameHeight / 2 } : { x: minX, y: minY };
      addFrame(frameWidth, frameHeight, width < 32 ? state.lastFramePreset.name : "사용자 프레임", framePoint);
      return;
    }
    if (type === "pen") {
      const minPointX = Math.min.apply(null, points.map(function (p) { return p.x; }));
      const minPointY = Math.min.apply(null, points.map(function (p) { return p.y; }));
      const maxPointX = Math.max.apply(null, points.map(function (p) { return p.x; }));
      const maxPointY = Math.max.apply(null, points.map(function (p) { return p.y; }));
      addCanvasObject({ type: "pen", name: "펜 경로", x: minPointX, y: minPointY, width: Math.max(1,maxPointX-minPointX), height: Math.max(1,maxPointY-minPointY), points: points.map(function (p) { return { x: p.x-minPointX, y: p.y-minPointY }; }) });
      return;
    }
    const objWidth = width < 8 ? 96 : width, objHeight = height < 8 ? 72 : height;
    addCanvasObject({ type: type, name: ({rect:"직사각형",ellipse:"타원",line:"선",arrow:"화살표"})[type] || "도형", x: minX, y: minY, width: objWidth, height: objHeight });
  }
  function deleteSelectedCanvasObjects() {
    if (!state.selectedObjectIds.length) return;
    const removeIds = MI4MECore.deletionIds(state.objects, state.selectedObjectIds, AUTO_FRAME_ID);
    if (!removeIds.size) { showToast("AUTO LAYER는 고정된 작업 공간 레이어예요."); return; }
    captureHistory();
    const removedImageAssets = state.objects.filter(function (item) { return removeIds.has(item.id) && item.type === "image"; }).map(function (item) { return item.imageId; });
    state.objects = state.objects.filter(function (item) { return !removeIds.has(item.id); });
    Array.from(new Set(removedImageAssets)).forEach(function (assetId) {
      if (state.objects.some(function (item) { return item.type === "image" && item.imageId === assetId; })) return;
      const asset = state.images.find(function (image) { return image.id === assetId; });
      if (asset) { if (asset.objectUrl) URL.revokeObjectURL(asset.objectUrl); state.images = state.images.filter(function (image) { return image.id !== assetId; }); }
    });
    state.selectedObjectIds = [];
    state.selectedIds = [];
    state.activeId = null;
    renderAll();
  }
  function intersectRects(a, b) {
    const rect = { left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) };
    return rect.right > rect.left && rect.bottom > rect.top ? rect : null;
  }
  function imageScreenGeometry(imageObjectId) {
    const node = Array.from($("boardWorld").querySelectorAll(".canvas-image-item")).find(function (element) { return element.dataset.objectId === imageObjectId; });
    if (!node) return null;
    const imageRect = node.getBoundingClientRect();
    let clipRect = imageRect;
    const placement = state.objects.find(function (item) { return item.id === imageObjectId; });
    const frameIds = placement ? MI4MECore.ancestors(state.objects, placement.id).filter(function (item) { return item.type === "frame"; }).map(function (item) { return item.id; }) : [];
    frameIds.forEach(function (frameId) {
      const frameNode = Array.from($("boardWorld").querySelectorAll(".board-frame")).find(function (element) { return element.dataset.objectId === frameId; });
      const frameViewport = frameNode && frameNode.querySelector(":scope > .frame-viewport");
      if (frameViewport && clipRect) clipRect = intersectRects(clipRect, frameViewport.getBoundingClientRect());
    });
    clipRect = clipRect && intersectRects(clipRect, $("canvasArea").getBoundingClientRect());
    return clipRect && placement ? { imageRect: imageRect, clipRect: clipRect, inverseMatrix: MI4MECore.invert(MI4MECore.worldMatrix(state.objects, placement.id)), placementWidth: placement.width, placementHeight: placement.height } : null;
  }
  function clipPolygonToRect(polygon, rect) {
    let result = polygon.slice();
    const boundaries = [
      { inside: function (point) { return point.x >= rect.left; }, intersect: function (a, b) { const t = (rect.left - a.x) / (b.x - a.x || Number.EPSILON); return { x: rect.left, y: a.y + (b.y - a.y) * t }; } },
      { inside: function (point) { return point.x <= rect.right; }, intersect: function (a, b) { const t = (rect.right - a.x) / (b.x - a.x || Number.EPSILON); return { x: rect.right, y: a.y + (b.y - a.y) * t }; } },
      { inside: function (point) { return point.y >= rect.top; }, intersect: function (a, b) { const t = (rect.top - a.y) / (b.y - a.y || Number.EPSILON); return { x: a.x + (b.x - a.x) * t, y: rect.top }; } },
      { inside: function (point) { return point.y <= rect.bottom; }, intersect: function (a, b) { const t = (rect.bottom - a.y) / (b.y - a.y || Number.EPSILON); return { x: a.x + (b.x - a.x) * t, y: rect.bottom }; } }
    ];
    boundaries.forEach(function (boundary) {
      if (!result.length) return;
      const input = result;
      result = [];
      let previous = input[input.length - 1];
      let previousInside = boundary.inside(previous);
      input.forEach(function (current) {
        const currentInside = boundary.inside(current);
        if (currentInside) {
          if (!previousInside) result.push(boundary.intersect(previous, current));
          result.push(current);
        } else if (previousInside) result.push(boundary.intersect(previous, current));
        previous = current;
        previousInside = currentInside;
      });
    });
    return result;
  }
  function polygonArea(polygon) {
    let area = 0;
    for (let index = 0; index < polygon.length; index++) {
      const next = polygon[(index + 1) % polygon.length];
      area += polygon[index].x * next.y - next.x * polygon[index].y;
    }
    return Math.abs(area / 2);
  }
  function smartSourcePolygon(points, placement, image) {
    const naturalWidth = image.width || (image.sourceImage && image.sourceImage.naturalWidth) || 1;
    const naturalHeight = image.height || (image.sourceImage && image.sourceImage.naturalHeight) || 1;
    let contentWidth = 1, contentHeight = 1;
    if (!placement.cropRect && placement.fillMode === "contain") {
      const sourceRatio = naturalWidth / naturalHeight, boxRatio = placement.width / Math.max(1, placement.height);
      if (sourceRatio > boxRatio) contentHeight = boxRatio / sourceRatio;
      else contentWidth = sourceRatio / boxRatio;
    }
    const contentLeft = (1 - contentWidth) / 2, contentTop = (1 - contentHeight) / 2;
    const crop = placement.cropRect;
    const angle = -(Number(placement.imageRotation) || 0) * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    return points.map(function (point) {
      let x = placement.flipX ? 1 - point.x : point.x;
      let y = placement.flipY ? 1 - point.y : point.y;
      const dx = x - .5, dy = y - .5;
      x = .5 + dx * cos - dy * sin;
      y = .5 + dx * sin + dy * cos;
      if (crop) return {
        x: Math.max(0, Math.min(1, crop.x + x * crop.width)),
        y: Math.max(0, Math.min(1, crop.y + y * crop.height))
      };
      return {
        x: Math.max(0, Math.min(1, (x - contentLeft) / contentWidth)),
        y: Math.max(0, Math.min(1, (y - contentTop) / contentHeight))
      };
    });
  }
  function smartDisplayPolygon(points, placement, image) {
    const naturalWidth = image.width || (image.sourceImage && image.sourceImage.naturalWidth) || 1;
    const naturalHeight = image.height || (image.sourceImage && image.sourceImage.naturalHeight) || 1;
    let contentWidth = 1, contentHeight = 1;
    if (!placement.cropRect && placement.fillMode === "contain") {
      const sourceRatio = naturalWidth / naturalHeight, boxRatio = placement.width / Math.max(1, placement.height);
      if (sourceRatio > boxRatio) contentHeight = boxRatio / sourceRatio;
      else contentWidth = sourceRatio / boxRatio;
    }
    const contentLeft = (1 - contentWidth) / 2, contentTop = (1 - contentHeight) / 2;
    const crop = placement.cropRect;
    const angle = (Number(placement.imageRotation) || 0) * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    return points.map(function (point) {
      let x = crop ? (point.x - crop.x) / crop.width : contentLeft + point.x * contentWidth;
      let y = crop ? (point.y - crop.y) / crop.height : contentTop + point.y * contentHeight;
      const dx = x - .5, dy = y - .5;
      x = .5 + dx * cos - dy * sin;
      y = .5 + dx * sin + dy * cos;
      if (placement.flipX) x = 1 - x;
      if (placement.flipY) y = 1 - y;
      return { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) };
    });
  }
  function createSmartSelectionInput(image, polygon) {
    const source = image && image.sourceImage;
    const naturalWidth = source && (source.naturalWidth || source.width), naturalHeight = source && (source.naturalHeight || source.height);
    if (!source || !source.complete || !naturalWidth || !naturalHeight || polygon.length < 3) return null;
    let minX = 1, minY = 1, maxX = 0, maxY = 0;
    polygon.forEach(function (point) { minX = Math.min(minX, point.x); minY = Math.min(minY, point.y); maxX = Math.max(maxX, point.x); maxY = Math.max(maxY, point.y); });
    if (maxX <= minX || maxY <= minY) return null;
    const marginX = Math.max(6 / naturalWidth, (maxX - minX) * .12);
    const marginY = Math.max(6 / naturalHeight, (maxY - minY) * .12);
    const cropLeft = Math.max(0, Math.floor((minX - marginX) * naturalWidth));
    const cropTop = Math.max(0, Math.floor((minY - marginY) * naturalHeight));
    const cropRight = Math.min(naturalWidth, Math.ceil((maxX + marginX) * naturalWidth));
    const cropBottom = Math.min(naturalHeight, Math.ceil((maxY + marginY) * naturalHeight));
    const cropWidth = cropRight - cropLeft, cropHeight = cropBottom - cropTop;
    if (cropWidth < 8 || cropHeight < 8) return null;
    const scale = Math.min(1, 512 / Math.max(cropWidth, cropHeight));
    const width = Math.max(1, Math.round(cropWidth * scale)), height = Math.max(1, Math.round(cropHeight * scale));
    const pixelsCanvas = document.createElement("canvas"), roughCanvas = document.createElement("canvas");
    pixelsCanvas.width = roughCanvas.width = width;
    pixelsCanvas.height = roughCanvas.height = height;
    const pixelsContext = pixelsCanvas.getContext("2d", { willReadFrequently: true });
    const roughContext = roughCanvas.getContext("2d", { willReadFrequently: true });
    if (!pixelsContext || !roughContext) return null;
    pixelsContext.imageSmoothingEnabled = true; pixelsContext.imageSmoothingQuality = "high";
    pixelsContext.drawImage(source, cropLeft, cropTop, cropWidth, cropHeight, 0, 0, width, height);
    roughContext.fillStyle = "#fff"; roughContext.beginPath();
    polygon.forEach(function (point, index) {
      const x = ((point.x * naturalWidth - cropLeft) / cropWidth) * width;
      const y = ((point.y * naturalHeight - cropTop) / cropHeight) * height;
      if (index) roughContext.lineTo(x, y); else roughContext.moveTo(x, y);
    });
    roughContext.closePath(); roughContext.fill();
    try {
      const rgba = pixelsContext.getImageData(0, 0, width, height).data;
      const roughRgba = roughContext.getImageData(0, 0, width, height).data;
      const roughMask = new Uint8Array(width * height);
      for (let index = 0; index < roughMask.length; index++) roughMask[index] = roughRgba[index * 4 + 3];
      pixelsCanvas.width = pixelsCanvas.height = roughCanvas.width = roughCanvas.height = 1;
      return {
        width: width, height: height, pixels: rgba, roughMask: roughMask,
        crop: { x: cropLeft / naturalWidth, y: cropTop / naturalHeight, width: cropWidth / naturalWidth, height: cropHeight / naturalHeight }
      };
    } catch (_) {
      pixelsCanvas.width = pixelsCanvas.height = roughCanvas.width = roughCanvas.height = 1;
      return null;
    }
  }
  function disposeSmartSelectionWorker() {
    if (smartSelectionWorker) smartSelectionWorker.terminate();
    smartSelectionWorker = null;
  }
  function cancelSmartSelectionProcessing(showFallback) {
    if (!activeSmartSelectionTask) return;
    clearTimeout(activeSmartSelectionTask.timer);
    activeSmartSelectionTask = null;
    disposeSmartSelectionWorker();
    if (showFallback) smartSelectionNotice = "자동 추정이 취소되어 자유 선택을 유지했어요.";
    renderProperties();
  }
  function finishSmartSelection(task, result) {
    if (activeSmartSelectionTask !== task) return;
    if (state.editMode !== "lasso" || state.activeTool !== "lasso" || state.activeLocalAdjustmentId !== task.adjustmentId ||
        !lassoSessionAdjustmentIds.has(task.adjustmentId)) {
      clearTimeout(task.timer);
      activeSmartSelectionTask = null;
      disposeSmartSelectionWorker();
      renderProperties();
      return;
    }
    clearTimeout(task.timer);
    activeSmartSelectionTask = null;
    const image = state.images.find(function (entry) { return entry.id === task.imageId; });
    const adjustment = image && (image.localAdjustments || []).find(function (entry) { return entry.id === task.adjustmentId; });
    if (!image || !adjustment || state.activeId !== task.imageId) { renderProperties(); return; }
    if (result && result.accepted && result.mask && result.mask.length === task.width * task.height && result.boundary && result.boundary.length >= 3 && image && adjustment && state.activeId === task.imageId) {
      captureHistory();
      adjustment.mask = {
        x: task.crop.x, y: task.crop.y, width: task.crop.width, height: task.crop.height,
        pixelWidth: task.width, pixelHeight: task.height, data: encodeSelectionMask(result.mask)
      };
      const sourceBoundary = result.boundary.map(function (point) {
        return { x: task.crop.x + point.x / task.width * task.crop.width, y: task.crop.y + point.y / task.height * task.crop.height };
      });
      const placement = state.objects.find(function (item) { return item.id === task.placementId; });
      adjustment.displayPolygon = placement ? smartDisplayPolygon(sourceBoundary, placement, image) : (adjustment.displayPolygon || adjustment.polygon);
      const maskCanvas = maskCanvasFromAlpha(task.width, task.height, result.mask);
      if (maskCanvas) localMaskCanvasCache.set(adjustment, maskCanvas);
      previewImageCache.delete(image.id);
      smartSelectionNotice = "스마트 선택 경계를 적용했어요.";
      renderAll();
      updateStatus("스마트 선택 완료");
      return;
    }
    smartSelectionNotice = "경계가 불분명해 자유 선택을 유지했어요.";
    renderProperties();
  }
  function startSmartSelectionProcessing(image, adjustment, polygon, placementId) {
    const input = createSmartSelectionInput(image, polygon);
    if (!input || !window.Worker) {
      smartSelectionNotice = "자동 경계를 찾지 못해 자유 선택을 유지했어요.";
      renderProperties();
      return;
    }
    let worker = smartSelectionWorker;
    if (!worker) {
      try {
        worker = new Worker(new URL("./smart-selection-worker.js", appScriptUrl));
        smartSelectionWorker = worker;
      } catch (_) {
        smartSelectionNotice = "자동 경계를 찾지 못해 자유 선택을 유지했어요.";
        renderProperties();
        return;
      }
    }
    const task = {
      requestId: ++smartSelectionRequest, imageId: image.id, adjustmentId: adjustment.id,
      width: input.width, height: input.height, crop: input.crop, placementId: placementId, timer: 0
    };
    activeSmartSelectionTask = task;
    smartSelectionNotice = "";
    renderProperties();
    worker.onmessage = function (event) {
      if (!event.data || event.data.requestId !== task.requestId) return;
      finishSmartSelection(task, event.data.result);
    };
    worker.onerror = function () {
      if (activeSmartSelectionTask === task) finishSmartSelection(task, null);
      disposeSmartSelectionWorker();
    };
    task.timer = setTimeout(function () {
      if (activeSmartSelectionTask !== task) return;
      disposeSmartSelectionWorker();
      finishSmartSelection(task, null);
    }, 1500);
    try {
      worker.postMessage({ type: "refine", requestId: task.requestId, width: input.width, height: input.height,
        pixels: input.pixels.buffer, roughMask: input.roughMask.buffer }, [input.pixels.buffer, input.roughMask.buffer]);
    } catch (_) {
      finishSmartSelection(task, null);
      disposeSmartSelectionWorker();
    }
  }
  function cropFrameEdgesAt(clientX, clientY, rect) {
    if (!rect) return "";
    const tolerance = 10;
    let edges = "";
    if (Math.abs(clientX - rect.left) <= tolerance) edges += "w";
    else if (Math.abs(clientX - rect.right) <= tolerance) edges += "e";
    if (Math.abs(clientY - rect.top) <= tolerance) edges += "n";
    else if (Math.abs(clientY - rect.bottom) <= tolerance) edges += "s";
    return edges;
  }
  function wrapImageInFrame(placement) {
    if (!placement) return null;
    const existingFrame = MI4MECore.ancestors(state.objects, placement.id).find(function (item) { return item.type === "frame"; });
    if (existingFrame) return existingFrame;
    const parentId = MI4MECore.parentId(placement);
    const frame = MI4MECore.normalizeObject({
      id: id(), type: "frame", name: MI4MECore.nextFrameName(state.objects), parentId: parentId,
      x: placement.x, y: placement.y, width: placement.width, height: placement.height
    });
    MI4MECore.setParent(placement, frame.id, state.objects.concat([frame]));
    placement.x = 0; placement.y = 0;
    state.objects.splice(state.objects.indexOf(placement), 0, frame);
    return frame;
  }
  function startModifierCropGesture(event, target) {
    const objectId = target && target.dataset.objectId;
    const object = state.objects.find(function (item) { return item.id === objectId; });
    if (!object || (object.type !== "frame" && object.type !== "image")) return false;
    let placement = object.type === "image" ? object : MI4MECore.descendants(state.objects, object.id).find(function (item) {
      return item.type === "image" && item.imageId === (currentImage() && currentImage().id);
    });
    if (object.type === "frame" && !placement) {
      placement = MI4MECore.descendants(state.objects, object.id).find(function (item) { return item.type === "image"; });
    }
    if (!placement) return false;
    const frameAncestor = MI4MECore.ancestors(state.objects, placement.id).find(function (item) { return item.type === "frame"; });
    const frameNode = frameAncestor
      ? Array.from($("boardWorld").querySelectorAll(".board-frame")).find(function (element) { return element.dataset.objectId === frameAncestor.id; })
      : target;
    const frameRect = frameNode && frameNode.getBoundingClientRect();
    const edges = cropFrameEdgesAt(event.clientX, event.clientY, frameRect);
    beginHistoryTransaction();
    const frame = wrapImageInFrame(placement);
    if (!frame) return false;
    enterCropMode(frame.id, placement.id);
    if (edges) {
      canvasGesture = {
        type: "frame-crop-resize", frameId: frame.id, edges: edges, temporaryCrop: true,
        startClient: { x: event.clientX, y: event.clientY },
        origin: { x: frame.x, y: frame.y, width: frame.width, height: frame.height },
        childOrigins: state.objects.filter(function (item) { return item.type === "image" && item.parentFrameId === frame.id; })
          .map(function (item) { return { id: item.id, x: item.x, y: item.y, imageId: item.imageId }; })
      };
    } else {
      canvasGesture = {
        type: "crop-move", objectId: placement.id, temporaryCrop: true,
        startClient: { x: event.clientX, y: event.clientY }, origin: { x: placement.x, y: placement.y, parentId: MI4MECore.parentId(placement) }
      };
    }
    event.preventDefault();
    return true;
  }
  function startCanvasGesture(event) {
    const canvas = $("canvasArea");
    const cropResizeHandle = event.target.closest("[data-crop-resize]");
    const resizeHandle = event.target.closest("[data-image-resize]");
    const objectResizeHandle = event.target.closest("[data-object-resize]");
    const rotationHandle = event.target.closest("[data-object-rotate]");
    let target = event.target.closest("[data-object-id]");
    const point = worldPoint(event.clientX, event.clientY);
    try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
    if (state.spaceDown || event.button === 1 || state.activeTool === "hand") {
      canvasGesture = { type: "pan", clientX: event.clientX, clientY: event.clientY, pan: { x: state.pan.x, y: state.pan.y } };
      return;
    }
    if (target) {
      const hit = state.objects.find(function (item) { return item.id === target.dataset.objectId; });
      if (hit && !MI4MECore.canInteract(state.objects, hit.id)) {
        const parent = !event.ctrlKey && !event.metaKey ? selectableParent(hit) : null;
        if (parent && MI4MECore.canInteract(state.objects, parent.id)) {
          target = Array.from($("boardWorld").querySelectorAll("[data-object-id]")).find(function (node) { return node.dataset.objectId === parent.id; });
        } else return;
      }
    }
    if (state.editMode !== "crop" && state.activeTool === "select" && (event.ctrlKey || event.metaKey) && target && !resizeHandle && !cropResizeHandle && !objectResizeHandle && !rotationHandle) {
      canvasGesture = { type: "modifier-pending", clientX: event.clientX, clientY: event.clientY, target: target };
      return;
    }
    if (state.editMode === "crop") {
      const frameNode = Array.from($("boardWorld").querySelectorAll(".board-frame")).find(function (element) { return element.dataset.objectId === state.cropFrameId; });
      const frameRect = frameNode && frameNode.getBoundingClientRect();
      const outsideFrame = frameRect && (event.clientX < frameRect.left || event.clientX > frameRect.right || event.clientY < frameRect.top || event.clientY > frameRect.bottom);
      if (!frameRect || (outsideFrame && !cropResizeHandle)) {
        exitCropMode();
      } else if (cropResizeHandle && cropResizeHandle.dataset.objectId === state.cropImageObjectId) {
        const item = state.objects.find(function (entry) { return entry.id === state.cropImageObjectId; });
        const image = item && state.images.find(function (entry) { return entry.id === item.imageId; });
        if (!item || !image) return;
        beginHistoryTransaction();
        const inverseMatrix = MI4MECore.invert(MI4MECore.worldMatrix(state.objects, item.id));
        canvasGesture = { type: "crop-resize", objectId: item.id, corner: cropResizeHandle.dataset.cropResize, start: point, startLocal: MI4MECore.transformPoint(inverseMatrix, point), inverseMatrix: inverseMatrix, startClient: { x: event.clientX, y: event.clientY }, origin: { x: item.x, y: item.y, width: item.width, height: item.height }, ratio: image.width / image.height };
        return;
      } else if (target && target.dataset.objectId === state.cropImageObjectId) {
        const item = state.objects.find(function (entry) { return entry.id === state.cropImageObjectId; });
        if (!item) return;
        beginHistoryTransaction();
         canvasGesture = { type: "crop-move", objectId: item.id, startClient: { x: event.clientX, y: event.clientY }, origin: { x: item.x, y: item.y, parentId: MI4MECore.parentId(item) } };
        return;
      } else {
        return;
      }
    }
    if (resizeHandle) {
      event.preventDefault();
      const objectId = resizeHandle.dataset.objectId;
      const item = state.objects.find(function (entry) { return entry.id === objectId && entry.type === "image"; });
      const image = item && state.images.find(function (entry) { return entry.id === item.imageId; });
      if (!item || !image || !MI4MECore.canInteract(state.objects, item.id)) return;
      if (!state.selectedObjectIds.includes(item.id)) selectCanvasObject(item.id, false, true);
      beginHistoryTransaction();
      canvasGesture = { type: "resize-image", objectId: item.id, corner: resizeHandle.dataset.imageResize };
      rebaseImageResize(canvasGesture, item, image, point, event);
      return;
    }
    if (objectResizeHandle) {
      event.preventDefault();
      const item = state.objects.find(function (entry) { return entry.id === objectResizeHandle.dataset.objectId; });
      if (!item || item.type === "image" || !MI4MECore.canInteract(state.objects, item.id)) return;
      beginHistoryTransaction();
      const inverseMatrix = MI4MECore.invert(MI4MECore.worldMatrix(state.objects, item.id));
      canvasGesture = { type: "resize-object", objectId: item.id, corner: objectResizeHandle.dataset.objectResize, start: point, inverseMatrix: inverseMatrix,
        origin: { x: item.x, y: item.y, width: item.width, height: item.height },
        childOrigins: item.type === "group" ? MI4MECore.childrenOf(state.objects, item.id).map(cloneHistoryObject) : [] };
      return;
    }
    if (rotationHandle) {
      event.preventDefault();
      const item = state.objects.find(function (entry) { return entry.id === rotationHandle.dataset.objectId; });
      if (!item || !MI4MECore.canInteract(state.objects, item.id)) return;
      const rect = rotationHandle.closest(".canvas-object").getBoundingClientRect();
      const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      beginHistoryTransaction();
      canvas.classList.add("is-rotating");
      canvasGesture = { type: "rotate-object", objectId: item.id, center: center,
        lastAngle: Math.atan2(event.clientY - center.y, event.clientX - center.x) * 180 / Math.PI, delta: 0,
        startClient: { x: event.clientX, y: event.clientY }, originRotation: Number(item.rotation) || 0 };
      return;
    }
    if (state.activeTool === "select" || state.activeTool === "scale") {
      if (target) {
        let objectId = target.dataset.objectId;
        const clickedObject = state.objects.find(function (item) { return item.id === objectId; });
        if (clickedObject && clickedObject.id !== state.imageEditId && !event.ctrlKey && !event.metaKey) {
          const parent = selectableParent(clickedObject);
          if (parent) objectId = parent.id;
        }
        const alreadySelected = state.selectedObjectIds.includes(objectId);
        if (!alreadySelected || event.shiftKey || event.ctrlKey || event.metaKey) selectCanvasObject(objectId, event.shiftKey, true);
        if (state.selectedObjectIds.includes(objectId)) {
          const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
          if (event.altKey) {
            const originals = selected.reduce(function (items, item) { return items.concat([item], MI4MECore.descendants(state.objects, item.id)); }, []);
            canvasGesture = {
              type: "duplicate", clientX: event.clientX, clientY: event.clientY,
              originals: originals.map(cloneHistoryObject), selectedOriginalIds: selected.map(function (item) { return item.id; })
            };
          } else {
            beginHistoryTransaction();
            canvasGesture = { type: "move", clientX: event.clientX, clientY: event.clientY, point: point, origins: new Map(selected.map(function (item) { return [item.id, { x: item.x, y: item.y, parentId: MI4MECore.parentId(item) }]; })) };
          }
        }
      } else {
        canvasGesture = { type: "selection-box", clientX: event.clientX, clientY: event.clientY, additive: event.shiftKey };
        updateGestureBox(event.clientX, event.clientY);
      }
      return;
    }
    if (state.activeTool === "text") {
      const text = window.prompt("캔버스에 입력할 텍스트", "텍스트");
      if (text && text.trim()) addCanvasObject({ type: "text", name: text.trim().slice(0,24), text: text.trim(), x: point.x, y: point.y, width: 360, height: 48 });
      setActiveTool("select");
      return;
    }
    const type = state.activeTool;
    if (type === "lasso") {
      cancelSmartSelectionProcessing(true);
      smartSelectionNotice = "";
      state.activeLocalAdjustmentId = null;
      renderProperties();
      const image = currentImage();
      const placement = currentImagePlacement(image);
      const geometry = placement && imageScreenGeometry(placement.id);
      if (!image || !placement || !geometry || !pointInRect({ x: event.clientX, y: event.clientY }, geometry.clipRect)) {
        showToast("올가미는 현재 Frame 안의 이미지 영역에서 시작해 주세요.");
        return;
      }
      canvasGesture = {
        type: "lasso-region", clientPoints: [{ x: event.clientX, y: event.clientY }],
        imageId: image.id, imageObjectId: placement.id, imageRect: geometry.imageRect, clipRect: geometry.clipRect,
        inverseMatrix: geometry.inverseMatrix, placementWidth: geometry.placementWidth, placementHeight: geometry.placementHeight,
        smartSelection: state.smartSelection === true
      };
      updateLassoOverlay();
      return;
    }
    if (["frame","rect","ellipse","line","arrow","pen"].includes(type)) {
      canvasGesture = { type: type, start: point, end: point, clientX: event.clientX, clientY: event.clientY, points: type === "pen" ? [point] : [] };
      updateGestureBox(event.clientX, event.clientY);
    }
  }
  function updateGestureBox(clientX, clientY) {
    if (!canvasGesture || !["frame","rect","ellipse","line","arrow","selection-box"].includes(canvasGesture.type)) return;
    const box = $("lassoBox");
    const area = $("canvasArea").getBoundingClientRect();
    const left = Math.min(canvasGesture.clientX, clientX) - area.left;
    const top = Math.min(canvasGesture.clientY, clientY) - area.top;
    box.style.left = left + "px";
    box.style.top = top + "px";
    box.style.width = Math.abs(clientX - canvasGesture.clientX) + "px";
    box.style.height = Math.abs(clientY - canvasGesture.clientY) + "px";
    box.classList.toggle("selection-box", canvasGesture.type === "selection-box");
    box.hidden = false;
  }
  function updateLassoOverlay() {
    if (!canvasGesture || canvasGesture.type !== "lasso-region") return;
    const area = $("canvasArea");
    const rect = area.getBoundingClientRect();
    const overlay = $("lassoOverlay");
    const path = $("lassoPath");
    overlay.setAttribute("viewBox", "0 0 " + Math.max(1, rect.width) + " " + Math.max(1, rect.height));
    const points = canvasGesture.clientPoints.map(function (point) {
      return { x: point.x - rect.left, y: point.y - rect.top };
    });
    path.setAttribute("d", points.map(function (point, index) {
      return (index ? "L" : "M") + point.x.toFixed(1) + " " + point.y.toFixed(1);
    }).join(" ") + (points.length > 2 ? " Z" : ""));
    const clipRect = canvasGesture.clipRect;
    overlay.style.clipPath = "inset(" + Math.max(0, clipRect.top - rect.top) + "px " + Math.max(0, rect.right - clipRect.right) + "px " + Math.max(0, rect.bottom - clipRect.bottom) + "px " + Math.max(0, clipRect.left - rect.left) + "px)";
    overlay.hidden = false;
  }
  function snapTargets(movingIds) {
    const movingSet = new Set();
    (movingIds || []).forEach(function (idValue) {
      movingSet.add(idValue); MI4MECore.descendants(state.objects, idValue).forEach(function (item) { movingSet.add(item.id); });
    });
    return state.objects.filter(function (item) {
      return !MI4MECore.isLogicalLayer(item) && !movingSet.has(item.id) && MI4MECore.canInteract(state.objects, item.id);
    }).map(function (item) { return MI4MECore.worldBounds(state.objects, item); });
  }
  function showSnapGuides(bestX, bestY) {
    const area = $("canvasArea").getBoundingClientRect();
    const elements = [];
    if (bestX) { const x = area.width / 2 + state.pan.x + (bestX.coordinate - 2000) * state.canvasZoom; elements.push('<i class="smart-guide vertical" style="left:' + x + 'px"></i>'); }
    if (bestY) { const y = area.height / 2 + state.pan.y + (bestY.coordinate - 1500) * state.canvasZoom; elements.push('<i class="smart-guide horizontal" style="top:' + y + 'px"></i>'); }
    $("smartGuides").innerHTML = elements.join("");
  }
  function snapMoveDelta(dx, dy, movingIds, origins) {
    const base = state.objects.map(function (item) {
      const origin = origins && origins.get(item.id);
      return origin ? Object.assign({}, item, { x: origin.x, y: origin.y }) : item;
    });
    const moving = (movingIds || []).map(function (idValue) { return base.find(function (item) { return item.id === idValue; }); }).filter(Boolean);
    const xCandidates = [], yCandidates = [];
    moving.forEach(function (item) {
      const box = MI4MECore.worldBounds(base, item);
      xCandidates.push(box.left + dx, (box.left + box.right) / 2 + dx, box.right + dx);
      yCandidates.push(box.top + dy, (box.top + box.bottom) / 2 + dy, box.bottom + dy);
    });
    const snap = MI4MECore.snapAxes(xCandidates, yCandidates, snapTargets(movingIds), 6 / state.canvasZoom);
    showSnapGuides(snap.x, snap.y);
    return { x: dx + (snap.x ? snap.x.delta : 0), y: dy + (snap.y ? snap.y.delta : 0) };
  }
  function snapResizePoint(point, objectId) {
    const snap = MI4MECore.snapAxes([point.x], [point.y], snapTargets([objectId]), 6 / state.canvasZoom);
    resizeSnap = snap;
    showSnapGuides(snap.x, snap.y);
    return { x: point.x + (snap.x ? snap.x.delta : 0), y: point.y + (snap.y ? snap.y.delta : 0) };
  }
  function rebaseImageResize(gesture, item, image, point, event) {
    gesture.origin = cloneHistoryObject(item);
    gesture.inverseMatrix = MI4MECore.invert(MI4MECore.worldMatrix(state.objects, item.id));
    gesture.startLocal = MI4MECore.transformPoint(gesture.inverseMatrix, point);
    gesture.ratio = item.width / item.height;
    gesture.pixelScale = item.pixelScale || item.width / Math.max(1, image.settings.width);
    gesture.crop = !!(event.ctrlKey || event.metaKey);
    gesture.proportional = !!event.shiftKey;
    gesture.sourceRect = MI4MECore.imageCropRect(item, image);
  }
  function updateResizeGuides(item, corner) {
    if (!resizeSnap) return;
    const local = {
      x: corner.includes("e") ? item.width : corner.includes("w") ? 0 : item.width / 2,
      y: corner.includes("s") ? item.height : corner.includes("n") ? 0 : item.height / 2
    };
    const actual = MI4MECore.transformPoint(MI4MECore.worldMatrix(state.objects, item.id), local);
    const epsilon = 0.75 / state.canvasZoom;
    showSnapGuides(
      resizeSnap.x && Math.abs(actual.x - resizeSnap.x.coordinate) <= epsilon ? resizeSnap.x : null,
      resizeSnap.y && Math.abs(actual.y - resizeSnap.y.coordinate) <= epsilon ? resizeSnap.y : null
    );
  }
  function pointInPolygon(point, polygon) {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const a = polygon[i], b = polygon[j];
      const crosses = (a.y > point.y) !== (b.y > point.y) &&
        point.x < (b.x - a.x) * (point.y - a.y) / ((b.y - a.y) || Number.EPSILON) + a.x;
      if (crosses) inside = !inside;
    }
    return inside;
  }
  function pointInRect(point, rect) {
    return point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
  }
  function segmentsIntersect(a, b, c, d) {
    function orientation(p, q, r) {
      const value = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
      return Math.abs(value) < 0.001 ? 0 : (value > 0 ? 1 : 2);
    }
    function onSegment(p, q, r) {
      return q.x <= Math.max(p.x, r.x) + 0.001 && q.x >= Math.min(p.x, r.x) - 0.001 &&
        q.y <= Math.max(p.y, r.y) + 0.001 && q.y >= Math.min(p.y, r.y) - 0.001;
    }
    const o1 = orientation(a, b, c), o2 = orientation(a, b, d);
    const o3 = orientation(c, d, a), o4 = orientation(c, d, b);
    if ((o1 === 0 && onSegment(a, c, b)) || (o2 === 0 && onSegment(a, d, b)) ||
      (o3 === 0 && onSegment(c, a, d)) || (o4 === 0 && onSegment(c, b, d))) return true;
    return o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0 && o1 !== o2 && o3 !== o4;
  }
  function lassoIntersectsRect(polygon, rect) {
    if (polygon.some(function (point) { return pointInRect(point, rect); })) return true;
    const corners = [
      { x: rect.left, y: rect.top }, { x: rect.right, y: rect.top },
      { x: rect.right, y: rect.bottom }, { x: rect.left, y: rect.bottom }
    ];
    if (corners.some(function (point) { return pointInPolygon(point, polygon); })) return true;
    const edges = corners.map(function (point, index) { return [point, corners[(index + 1) % corners.length]]; });
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      if (edges.some(function (edge) { return segmentsIntersect(a, b, edge[0], edge[1]); })) return true;
    }
    return false;
  }
  function moveCanvasGesture(event) {
    if (!canvasGesture) return;
    const point = worldPoint(event.clientX, event.clientY);
    if (canvasGesture.type === "pan") {
      state.pan.x = canvasGesture.pan.x + event.clientX - canvasGesture.clientX;
      state.pan.y = canvasGesture.pan.y + event.clientY - canvasGesture.clientY;
      updateCanvasViewport();
      return;
    }
    if (canvasGesture.type === "rotate-object") {
      const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
      if (!item) return;
      if (Math.hypot(event.clientX - canvasGesture.startClient.x, event.clientY - canvasGesture.startClient.y) < 2 && !canvasGesture.delta) return;
      lastRotationClick = null;
      const nextAngle = Math.atan2(event.clientY - canvasGesture.center.y, event.clientX - canvasGesture.center.x) * 180 / Math.PI;
      canvasGesture.delta += MI4MECore.rotationDelta(canvasGesture.lastAngle, nextAngle);
      canvasGesture.lastAngle = nextAngle;
      let angle = Math.round((canvasGesture.originRotation + canvasGesture.delta) * 10) / 10;
      if (event.shiftKey) angle = Math.round(angle / 15) * 15;
      item.rotation = angle;
      $("objectRotation").value = String(angle);
      showRotationReadout(angle, event.clientX, event.clientY);
      renderCanvasObjects(); updateCanvasViewport();
      return;
    }
    if (canvasGesture.type === "modifier-pending") {
      const distance = Math.hypot(event.clientX - canvasGesture.clientX, event.clientY - canvasGesture.clientY);
      if (distance < 4) return;
      const pending = canvasGesture;
      const startEvent = { clientX: pending.clientX, clientY: pending.clientY, preventDefault: function () {} };
      if (startModifierCropGesture(startEvent, pending.target)) {
        moveCanvasGesture(event);
      } else {
        const objectId = pending.target.dataset.objectId;
        selectCanvasObject(objectId, false, true);
        const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
        beginHistoryTransaction();
        canvasGesture = { type: "move", clientX: pending.clientX, clientY: pending.clientY,
          origins: new Map(selected.map(function (item) { return [item.id, { x: item.x, y: item.y, parentId: MI4MECore.parentId(item) }]; })) };
        moveCanvasGesture(event);
      }
      return;
    }
    if (canvasGesture.type === "crop-move") {
      const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
      if (!item) return;
      const delta = MI4MECore.worldVectorToLocal(state.objects, canvasGesture.origin.parentId || MI4MECore.parentId(item), {
        x: (event.clientX - canvasGesture.startClient.x) / state.canvasZoom,
        y: (event.clientY - canvasGesture.startClient.y) / state.canvasZoom
      });
      item.x = canvasGesture.origin.x + delta.x;
      item.y = canvasGesture.origin.y + delta.y;
      updatePreview();
      return;
    }
    if (canvasGesture.type === "frame-crop-resize") {
      const frame = state.objects.find(function (entry) { return entry.id === canvasGesture.frameId && entry.type === "frame"; });
      if (!frame) return;
      const dx = (event.clientX - canvasGesture.startClient.x) / state.canvasZoom;
      const dy = (event.clientY - canvasGesture.startClient.y) / state.canvasZoom;
      const west = canvasGesture.edges.indexOf("w") !== -1;
      const east = canvasGesture.edges.indexOf("e") !== -1;
      const north = canvasGesture.edges.indexOf("n") !== -1;
      const south = canvasGesture.edges.indexOf("s") !== -1;
      const width = west ? Math.max(24, canvasGesture.origin.width - dx) : (east ? Math.max(24, canvasGesture.origin.width + dx) : canvasGesture.origin.width);
      const height = north ? Math.max(24, canvasGesture.origin.height - dy) : (south ? Math.max(24, canvasGesture.origin.height + dy) : canvasGesture.origin.height);
      frame.x = west ? canvasGesture.origin.x + canvasGesture.origin.width - width : canvasGesture.origin.x;
      frame.y = north ? canvasGesture.origin.y + canvasGesture.origin.height - height : canvasGesture.origin.y;
      frame.width = width;
      frame.height = height;
      canvasGesture.childOrigins.forEach(function (origin) {
        const child = state.objects.find(function (entry) { return entry.id === origin.id; });
        if (child) {
          child.x = origin.x + (canvasGesture.origin.x - frame.x);
          child.y = origin.y + (canvasGesture.origin.y - frame.y);
        }
        const image = state.images.find(function (entry) { return entry.id === origin.imageId; });
        if (image) { image.settings.width = Math.round(width); image.settings.height = Math.round(height); }
      });
      updateDimensionFields();
      updatePreview();
      return;
    }
    if (canvasGesture.type === "crop-resize") {
      const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
      if (!item) return;
      const localPoint = MI4MECore.transformPoint(canvasGesture.inverseMatrix, point);
      const east = canvasGesture.corner.indexOf("e") !== -1;
      const south = canvasGesture.corner.indexOf("s") !== -1;
      const deltaX = (localPoint.x - canvasGesture.startLocal.x) * (east ? 1 : -1);
      const deltaY = (localPoint.y - canvasGesture.startLocal.y) * (south ? 1 : -1);
      let width;
      let height;
      if (Math.abs(deltaX) >= Math.abs(deltaY * canvasGesture.ratio)) {
        width = Math.max(24, canvasGesture.origin.width + deltaX);
        height = width / canvasGesture.ratio;
      } else {
        height = Math.max(24, canvasGesture.origin.height + deltaY);
        width = height * canvasGesture.ratio;
      }
      const fixedX = east ? canvasGesture.origin.x : canvasGesture.origin.x + canvasGesture.origin.width;
      const fixedY = south ? canvasGesture.origin.y : canvasGesture.origin.y + canvasGesture.origin.height;
      item.x = east ? fixedX : fixedX - width;
      item.y = south ? fixedY : fixedY - height;
      item.width = width;
      item.height = height;
      item.pixelScale = width / Math.max(1, state.images.find(function (image) { return image.id === item.imageId; }).width);
      updatePreview();
      return;
    }
    if (canvasGesture.type === "lasso-region") {
      const samples = typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : [event];
      samples.forEach(function (sample) {
        const next = { x: sample.clientX, y: sample.clientY };
        const last = canvasGesture.clientPoints[canvasGesture.clientPoints.length - 1];
        if (Math.hypot(next.x - last.x, next.y - last.y) >= 1) canvasGesture.clientPoints.push(next);
      });
      const last = canvasGesture.clientPoints[canvasGesture.clientPoints.length - 1];
      if (Math.hypot(event.clientX - last.x, event.clientY - last.y) > 0.25) {
        canvasGesture.clientPoints.push({ x: event.clientX, y: event.clientY });
      }
      canvasGesture.end = worldPoint(event.clientX, event.clientY);
      updateLassoOverlay();
      return;
    }
    if (canvasGesture.type === "resize-image") {
      const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
      const image = item && state.images.find(function (entry) { return entry.id === item.imageId; });
      if (!item || !image) return;
      const crop = !!(event.ctrlKey || event.metaKey), proportional = !!event.shiftKey;
      if (crop !== canvasGesture.crop || proportional !== canvasGesture.proportional) {
        rebaseImageResize(canvasGesture, item, image, point, event);
        showSnapGuides(null, null);
        return;
      }
      const localPoint = MI4MECore.transformPoint(canvasGesture.inverseMatrix, snapResizePoint(point, item.id));
      const origin = canvasGesture.origin;
      const limits = crop ? MI4MECore.imageCropLimits(canvasGesture.sourceRect, origin.width, origin.height, item.flipX, item.flipY) : null;
      const bounds = MI4MECore.resizeImageBounds(origin.width, origin.height, canvasGesture.corner,
        localPoint.x - canvasGesture.startLocal.x, localPoint.y - canvasGesture.startLocal.y,
        proportional ? canvasGesture.ratio : null, limits);
      MI4MECore.applyImageBounds(item, origin, bounds);
      item.cropRect = crop ? MI4MECore.cropImageBounds(canvasGesture.sourceRect, origin.width, origin.height, bounds, item.flipX, item.flipY) :
        Object.assign({}, canvasGesture.sourceRect);
      item.fillMode = "stretch";
      item.autoFit = false;
      item.pixelScale = canvasGesture.pixelScale;
      updateResizeGuides(item, canvasGesture.corner);
      image.settings.width = Math.max(1, Math.round(item.width / canvasGesture.pixelScale));
      image.settings.height = Math.max(1, Math.round(item.height / canvasGesture.pixelScale));
      updateDimensionFields();
      updatePreview();
      return;
    }
    if (canvasGesture.type === "resize-object") {
      const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
      if (!item) return;
      const localPoint = MI4MECore.transformPoint(canvasGesture.inverseMatrix, snapResizePoint(point, item.id));
      const delta = { x: localPoint.x - MI4MECore.transformPoint(canvasGesture.inverseMatrix, canvasGesture.start).x,
        y: localPoint.y - MI4MECore.transformPoint(canvasGesture.inverseMatrix, canvasGesture.start).y };
      const east = canvasGesture.corner.indexOf("e") !== -1;
      const south = canvasGesture.corner.indexOf("s") !== -1;
      const width = Math.max(24, canvasGesture.origin.width + (east ? delta.x : -delta.x));
      const height = Math.max(24, canvasGesture.origin.height + (south ? delta.y : -delta.y));
      item.x = east ? canvasGesture.origin.x : canvasGesture.origin.x + canvasGesture.origin.width - width;
      item.y = south ? canvasGesture.origin.y : canvasGesture.origin.y + canvasGesture.origin.height - height;
      item.width = width; item.height = height;
      updateResizeGuides(item, canvasGesture.corner);
      if (item.type === "group") {
        const sx = width / canvasGesture.origin.width, sy = height / canvasGesture.origin.height;
        canvasGesture.childOrigins.forEach(function (origin) {
          const child = state.objects.find(function (entry) { return entry.id === origin.id; });
          if (!child) return;
          child.x = origin.x * sx; child.y = origin.y * sy;
          child.width = origin.width * sx; child.height = origin.height * sy;
        });
      }
      renderCanvasObjects(); updateCanvasViewport();
      return;
    }
    if (canvasGesture.type === "duplicate") {
      const distance = Math.hypot(event.clientX - canvasGesture.clientX, event.clientY - canvasGesture.clientY);
      if (distance < 2) return;
      beginHistoryTransaction();
      const originX = canvasGesture.clientX, originY = canvasGesture.clientY;
      cloneSceneSelection(canvasGesture.selectedOriginalIds, 0);
      const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
      canvasGesture = { type: "move", clientX: originX, clientY: originY,
        origins: new Map(selected.map(function (item) { return [item.id, { x: item.x, y: item.y, parentId: MI4MECore.parentId(item) }]; })) };
      moveCanvasGesture(event);
      return;
    }
    if (canvasGesture.type === "move") {
      const dx = (event.clientX - canvasGesture.clientX) / state.canvasZoom;
      const dy = (event.clientY - canvasGesture.clientY) / state.canvasZoom;
      const snapped = snapMoveDelta(dx, dy, Array.from(canvasGesture.origins.keys()), canvasGesture.origins);
      canvasGesture.origins.forEach(function (origin, objectId) {
        const item = state.objects.find(function (entry) { return entry.id === objectId; });
        if (item) {
          const delta = MI4MECore.worldVectorToLocal(state.objects, origin.parentId, { x: snapped.x, y: snapped.y });
          item.x = origin.x + delta.x; item.y = origin.y + delta.y;
        }
      });
      renderCanvasObjects();
      updatePreview();
      return;
    }
    canvasGesture.end = worldPoint(event.clientX, event.clientY);
    if (canvasGesture.type === "pen") canvasGesture.points.push(canvasGesture.end);
    updateGestureBox(event.clientX, event.clientY);
  }
  function finishCanvasGesture(event) {
    if (!canvasGesture) return;
    const gesture = canvasGesture;
    canvasGesture = null;
    $("lassoBox").hidden = true;
    $("lassoOverlay").hidden = true;
    $("smartGuides").innerHTML = "";
    if (gesture.type === "duplicate") { renderAll(); return; }
    if (gesture.type === "modifier-pending") {
      selectCanvasObject(gesture.target.dataset.objectId, false, true);
      return;
    }
    if (gesture.type === "selection-box") {
      const width = Math.abs(event.clientX - gesture.clientX);
      const height = Math.abs(event.clientY - gesture.clientY);
      const box = {
        left: Math.min(gesture.clientX, event.clientX), top: Math.min(gesture.clientY, event.clientY),
        right: Math.max(gesture.clientX, event.clientX), bottom: Math.max(gesture.clientY, event.clientY)
      };
      const hits = width < 4 && height < 4 ? [] : state.objects.filter(function (item) {
        if (!MI4MECore.canInteract(state.objects, item.id)) return false;
        const node = Array.from($("boardWorld").children).find(function (element) { return element.dataset && element.dataset.objectId === item.id; });
        if (!node) return false;
        const rect = node.getBoundingClientRect();
        return rect.right >= box.left && rect.left <= box.right && rect.bottom >= box.top && rect.top <= box.bottom;
      }).map(function (item) { return item.id; });
      setCanvasSelection(MI4MECore.selectionRoots(state.objects, hits).map(function (item) { return item.id; }), gesture.additive);
      if (state.activeTool === "scale") setActiveTool("select");
      return;
    }
    if (gesture.type === "resize-image" || gesture.type === "resize-object" || gesture.type === "rotate-object") {
      if (gesture.type === "rotate-object") { $("rotationReadout").hidden = true; $("canvasArea").classList.remove("is-rotating"); }
      const item = state.objects.find(function (entry) { return entry.id === gesture.objectId; });
      if (gesture.type === "resize-image") updatePlacementFocalPoint(item);
      if (gesture.type === "resize-object" && item && item.type === "frame") {
        item.sizeMode = "independent"; item.aspectRatio = item.width / Math.max(1, item.height);
        if (item.x !== gesture.origin.x || item.y !== gesture.origin.y) item.layoutManaged = false;
      }
      commitHistoryTransaction();
      renderAll();
      updateStatus(gesture.type === "resize-image" ? "이미지 크기 변경됨" : (gesture.type === "rotate-object" ? "개체 회전됨" : "개체 크기 변경됨"));
      if (state.activeTool === "scale") setActiveTool("select");
      return;
    }
    if (gesture.type === "crop-move" || gesture.type === "crop-resize" || gesture.type === "frame-crop-resize") {
      if (gesture.type === "crop-move" || gesture.type === "crop-resize") updatePlacementFocalPoint(state.objects.find(function (item) { return item.id === gesture.objectId; }));
      if (gesture.type === "frame-crop-resize") {
        const frame = state.objects.find(function (item) { return item.id === gesture.frameId && item.type === "frame"; });
        if (frame) { frame.sizeMode = "independent"; frame.aspectRatio = frame.width / Math.max(1, frame.height); frame.layoutManaged = false; }
      }
      commitHistoryTransaction();
      if (gesture.temporaryCrop) exitCropMode(); else renderAll();
      updateStatus("크롭 위치 업데이트됨");
      return;
    }
    if (gesture.type === "move") {
      gesture.origins.forEach(function (origin, objectId) {
        const item = state.objects.find(function (entry) { return entry.id === objectId; });
        if (!item) return;
        if (Math.abs(item.x - origin.x) < 0.001 && Math.abs(item.y - origin.y) < 0.001) return;
        if (item.type === "frame" && MI4MECore.parentId(item) === AUTO_FRAME_ID) item.layoutManaged = false;
        if (item.type === "image") updatePlacementFocalPoint(item);
      });
      commitHistoryTransaction(); renderAll(); if (state.activeTool === "scale") setActiveTool("select"); return;
    }
    if (gesture.type === "pan") { renderAll(); if (state.activeTool === "hand") setActiveTool("select"); return; }
    if (gesture.type === "lasso-region") {
      const last = gesture.clientPoints[gesture.clientPoints.length - 1];
      if (Math.hypot(event.clientX - last.x, event.clientY - last.y) > 0.25) gesture.clientPoints.push({ x: event.clientX, y: event.clientY });
      const polygon = clipPolygonToRect(gesture.clientPoints, gesture.clipRect);
      const area = polygonArea(polygon);
      const image = state.images.find(function (entry) { return entry.id === gesture.imageId; });
      if (!image || polygon.length < 3 || area < 12 || gesture.imageRect.width <= 0 || gesture.imageRect.height <= 0) {
        showToast("선택 영역을 만들지 못했어요. 조금 더 크게 그려 주세요.");
        return;
      }
      const normalized = polygon.map(function (point) {
        const local = MI4MECore.transformPoint(gesture.inverseMatrix, worldPoint(point.x, point.y));
        return {
          x: Math.max(0, Math.min(1, local.x / gesture.placementWidth)),
          y: Math.max(0, Math.min(1, local.y / gesture.placementHeight))
        };
      });
      const placement = state.objects.find(function (item) { return item.id === gesture.imageObjectId; });
      const sourcePolygon = gesture.smartSelection && placement ? smartSourcePolygon(normalized, placement, image) : normalized;
      const adjustment = { id: id(), polygon: sourcePolygon, settings: { brightness: 0, contrast: 0, saturation: 0, temperature: 0 } };
      if (gesture.smartSelection) adjustment.displayPolygon = normalized.map(function (point) { return { x: point.x, y: point.y }; });
      captureHistory();
      image.localAdjustments = image.localAdjustments || [];
      image.localAdjustments.push(adjustment);
      lassoSessionAdjustmentIds.add(adjustment.id);
      state.activeId = image.id;
      state.selectedIds = [image.id];
      state.activeLocalAdjustmentId = adjustment.id;
      renderAll();
      updateStatus("올가미 영역 추가됨");
      if (gesture.smartSelection) startSmartSelectionProcessing(image, adjustment, sourcePolygon, gesture.imageObjectId);
      return;
    }
    const end = worldPoint(event.clientX, event.clientY);
    drawObject(gesture.type, gesture.start, end, gesture.points.length ? gesture.points : [gesture.start,end]);
    setActiveTool("select");
  }
  function removeImages(ids) {
    const removeSet = new Set(ids);
    const found = state.images.some(function (img) { return removeSet.has(img.id); });
    if (!found) return;
    captureHistory();
    state.images = state.images.filter(function (img) {
      if (!removeSet.has(img.id)) return true;
      if (img.objectUrl) URL.revokeObjectURL(img.objectUrl);
      return false;
    });
    state.selectedIds = state.selectedIds.filter(function (value) { return !removeSet.has(value); });
    const removedObjectIds = state.objects.filter(function (item) { return item.type === "image" && removeSet.has(item.imageId); }).map(function (item) { return item.id; });
    state.objects = state.objects.filter(function (item) { return item.type !== "image" || !removeSet.has(item.imageId); });
    state.selectedObjectIds = state.selectedObjectIds.filter(function (value) { return !removedObjectIds.includes(value); });
    if (!state.selectedIds.length && state.images.length) state.selectedIds = [state.images[0].id];
    if (!state.images.some(function (img) { return img.id === state.activeId; })) state.activeId = state.selectedIds[0] || null;
    renderAll();
    updateStatus("이미지 정리됨");
  }
  function openFilePicker() { $("fileInput").click(); }
  async function addFiles(files, targetFrameId) {
    const allowed = Array.from(files).filter(function (file) {
      return /^image\/(jpeg|png|webp)$/i.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name);
    });
    if (!allowed.length) {
      showToast("JPG, PNG, WebP 파일을 선택해 주세요.");
      return;
    }
    const autoLayer = state.objects.find(function (item) { return item.id === AUTO_FRAME_ID && item.type === "auto-frame"; });
    const routeToWorkspaceLayer = !autoLayer || isAutoLayerLocked() || !MI4MECore.isVisible(state.objects, autoLayer);
    const importTargetFrameId = routeToWorkspaceLayer ? null : targetFrameId;
    const workspaceLayer = routeToWorkspaceLayer
      ? highestEligibleWorkspaceLayer()
      : (importTargetFrameId ? null : selectedWorkspaceLayer());
    if (importTargetFrameId) {
      const target = state.objects.find(function (item) { return item.id === importTargetFrameId && item.type === "frame"; });
      const placement = target && MI4MECore.childrenOf(state.objects, target.id).find(function (item) { return item.type === "image"; });
      if (!target || !MI4MECore.canInteract(state.objects, target.id) || (placement && !MI4MECore.canInteract(state.objects, placement.id))) {
        showToast("잠긴 프레임이나 이미지는 변경할 수 없어요.");
        return;
      }
    }
    let added = 0;
    let historyCaptured = false;
    const pasteStamp = Date.now();
    let frameForFirstImage = state.objects.find(function (item) { return item.id === importTargetFrameId && item.type === "frame"; }) || null;
    for (let index = 0; index < allowed.length; index++) {
      const file = allowed[index];
      const extension = file.type === "image/jpeg" ? ".jpg" : (file.type === "image/webp" ? ".webp" : ".png");
      const fileName = file.name && file.name.trim() ? file.name : "붙여넣은 이미지 " + pasteStamp + "-" + (index + 1) + extension;
      try {
        const url = URL.createObjectURL(file);
        const image = await new Promise(function (resolve, reject) {
          const probe = new Image();
          probe.onload = function () { resolve(probe); };
          probe.onerror = function () { reject(new Error("이미지를 읽을 수 없습니다.")); };
          probe.src = url;
        });
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        if (workspaceLayer && (!state.objects.includes(workspaceLayer) || !MI4MECore.canInteract(state.objects, workspaceLayer.id))) {
          URL.revokeObjectURL(url); showToast("선택한 레이어에 이미지를 추가할 수 없어요."); continue;
        }
        const imageRecord = { id: id(), name: fileName, width: width, height: height, size: file.size, url: url, objectUrl: url, file: file, sourceImage: image, settings: settingDefaults(width, height), localAdjustments: [], demo: false };
        if (!historyCaptured) { captureHistory(); historyCaptured = true; }
        state.images.push(imageRecord);
        if (workspaceLayer) {
          createWorkspaceImage(imageRecord, workspaceLayer);
        } else if (frameForFirstImage) {
          const targetFrame = frameForFirstImage;
          const existingPlacement = MI4MECore.childrenOf(state.objects, targetFrame.id).find(function (item) { return item.type === "image"; });
          if (existingPlacement) replaceFrameImage(imageRecord, targetFrame, existingPlacement);
          else createFrameForImage(imageRecord, targetFrame, index);
        } else {
          createFrameForImage(imageRecord, null, index);
        }
        frameForFirstImage = null;
        added++;
      } catch (error) {
        showToast(fileName + " 파일을 읽지 못했어요.");
      }
    }
    if (added) {
      state.selectedIds = state.images.slice(-added).map(function (img) { return img.id; });
      state.activeId = state.selectedIds[0];
      state.selectedObjectIds = state.objects.filter(function (item) { return item.type === "image" && state.selectedIds.includes(item.imageId); }).map(function (item) { return item.id; });
      state.deepSelectionId = added === 1 ? state.selectedObjectIds[0] || null : null;
      state.compare = false;
      reconcileLayerSelection();
      renderAll();
      updateStatus("로컬에서 처리 중");
      showToast(added + "개 이미지를 가져왔어요.");
    }
    $("fileInput").value = "";
  }
  function handleClipboardPaste(event) {
    const activeElement = document.activeElement;
    const editingText = activeElement.isContentEditable || ["INPUT","TEXTAREA"].includes(activeElement.tagName);
    if (editingText || !event.clipboardData) return;
    const items = Array.from(event.clipboardData.items || []).filter(function (item) {
      return item.kind === "file" && /^image\//i.test(item.type);
    });
    let files = items.map(function (item) { return item.getAsFile(); }).filter(Boolean);
    if (!files.length) {
      files = Array.from(event.clipboardData.files || []).filter(function (file) { return /^image\//i.test(file.type); });
    }
    if (!files.length) {
      if (state.objectClipboard && state.objectClipboard.length) { event.preventDefault(); pasteSelection(); }
      return;
    }
    event.preventDefault();
    addFiles(files);
  }
  function setAdjustment(key, value) {
    const numericValue = Math.max(-100, Math.min(100, Math.round((Number(value) || 0) * 10) / 10));
    if (state.editMode === "lasso") {
      const adjustment = activeLocalAdjustment(currentImage());
      if (!adjustment) return;
      adjustment.settings[key] = numericValue;
      $(key + "Number").value = formatAdjustment(numericValue);
      $(key + "Slider").value = numericValue;
      updatePreview();
      return;
    }
    const image = currentImage();
    if (!image) return;
    image.settings[key] = numericValue;
    $(key + "Number").value = formatAdjustment(numericValue);
    $(key + "Slider").value = numericValue;
    updatePreview();
  }
  function setAutoAdjustment(key, value) {
    if (isAutoLayerLocked()) return;
    const next = MI4MECore.normalizeAdjustments(Object.assign({}, state.autoFrame.adjustments, { [key]: value }));
    state.autoFrame.adjustments = next;
    $("auto-" + key + "Number").value = formatAdjustment(next[key]);
    $("auto-" + key + "Slider").value = next[key];
    updatePreview();
  }
  function setWorkspaceLayerAdjustment(key, value) {
    const layer = selectedWorkspaceLayerForProperties();
    if (!layer || MI4MECore.isLocked(state.objects, layer.id)) return;
    const next = MI4MECore.normalizeAdjustments(Object.assign({}, layer.sharedAdjustments, { [key]: value }));
    layer.sharedAdjustments = next;
    $("layer-" + key + "Number").value = formatAdjustment(next[key]);
    $("layer-" + key + "Slider").value = next[key];
    updatePreview();
  }
  function setDimension(key, value) {
    const dimension = Math.max(1, Math.min(10000, Math.round(Number(value) || 1)));
    if (!currentImage()) return;
    applyPatchToTargets(function (img) {
      const patch = {};
      patch[key] = dimension;
      if (state.locked) {
        const ratio = img.settings.width / img.settings.height;
        if (key === "width") patch.height = Math.max(1, Math.round(dimension / ratio));
        else patch.width = Math.max(1, Math.round(dimension * ratio));
      }
      return patch;
    }, false);
  }
  function undo() {
    commitHistoryTransaction();
    const current = makeHistorySnapshot();
    const currentKey = historyKey(current);
    let snapshot = null;
    while (state.history.length && !snapshot) {
      const candidate = state.history.pop();
      if (historyKey(candidate) !== currentKey) snapshot = candidate;
    }
    if (!snapshot) { updateHistoryButtons(); return; }
    state.future.push(current);
    restoreSnapshot(snapshot);
  }
  function redo() {
    commitHistoryTransaction();
    const current = makeHistorySnapshot();
    const currentKey = historyKey(current);
    let snapshot = null;
    while (state.future.length && !snapshot) {
      const candidate = state.future.pop();
      if (historyKey(candidate) !== currentKey) snapshot = candidate;
    }
    if (!snapshot) { updateHistoryButtons(); return; }
    state.history.push(current);
    restoreSnapshot(snapshot);
  }
  function restoreSnapshot(snapshot) {
    state.imageEditId = null;
    const currentById = new Map(state.images.map(function (img) { return [img.id, img]; }));
    const targetIds = new Set(snapshot.images.map(function (img) { return img.id; }));
    state.images.forEach(function (img) {
      if (!targetIds.has(img.id) && img.objectUrl) URL.revokeObjectURL(img.objectUrl);
    });
    state.images = snapshot.images.map(function (saved) {
      const copy = cloneHistoryImage(saved);
      const current = currentById.get(saved.id);
      if (current && current.objectUrl) {
        copy.url = current.url;
        copy.objectUrl = current.objectUrl;
        copy.file = current.file || saved.file;
      } else if (saved.file && saved.objectUrl) {
        copy.url = URL.createObjectURL(saved.file);
        copy.objectUrl = copy.url;
      }
      return copy;
    });
    state.autoFrame = Object.assign({ id: AUTO_FRAME_ID, layoutOrigin: null }, MI4MEPreferences.defaults().autoFrame, snapshot.autoFrame || {});
    state.objects = MI4MECore.normalizeScene(snapshot.objects.map(cloneHistoryObject));
    ensureAutoFrameNode();
    const imageIds = new Set(state.images.map(function (img) { return img.id; }));
    const objectIds = new Set(state.objects.map(function (item) { return item.id; }));
    state.selectedIds = snapshot.selectedIds.filter(function (value) { return imageIds.has(value); });
    state.selectedObjectIds = snapshot.selectedObjectIds.filter(function (value) { return objectIds.has(value); });
    state.activeId = imageIds.has(snapshot.activeId) ? snapshot.activeId : (state.selectedIds[0] || null);
    reconcileLayerSelection();
    if (state.editMode === "lasso") {
      const activeImage = state.images.find(function (image) { return image.id === state.activeId; });
      const regions = activeImage && activeImage.localAdjustments || [];
      if (!regions.some(function (adjustment) { return adjustment.id === state.activeLocalAdjustmentId; })) {
        state.activeLocalAdjustmentId = null;
      }
    } else {
      state.activeLocalAdjustmentId = null;
      state.images.forEach(removeNeutralLocalAdjustments);
    }
    state.deepSelectionId = state.selectedObjectIds.length === 1 && state.objects.some(function (item) { return item.id === state.selectedObjectIds[0] && item.type === "image"; }) ? state.selectedObjectIds[0] : null;
    renderAll();
    updateStatus("변경 사항 업데이트됨");
  }
  function groupSelectedObjects() {
    if (MI4MECore.selectionRoots(state.objects, state.selectedObjectIds).some(MI4MECore.isLogicalLayer)) { showToast("작업 공간 레이어는 그룹으로 묶을 수 없어요."); return; }
    const beforeIds = state.selectedObjectIds.slice();
    captureHistory();
    const group = MI4MECore.groupSelection(state.objects, beforeIds, id());
    if (!group) { showToast("같은 부모 안의 개체를 두 개 이상 선택해 주세요."); return; }
    state.selectedObjectIds = [group.id];
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = state.selectedIds[0] || null;
    renderAll();
  }
  function ungroupSelectedObjects() {
    const groups = selectedCanvasObjects().filter(function (item) { return item.type === "group"; });
    if (!groups.length) return;
    captureHistory();
    const children = groups.reduce(function (all, group) { return all.concat(MI4MECore.ungroup(state.objects, group.id)); }, []);
    state.selectedObjectIds = children.map(function (item) { return item.id; });
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = state.selectedIds[0] || null;
    renderAll();
  }
  function frameSelection() {
    const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
    if (!selected.length) return;
    if (selected.some(MI4MECore.isLogicalLayer)) { showToast("작업 공간 레이어는 Frame 안에 넣을 수 없어요."); return; }
    const parents = new Set(selected.map(MI4MECore.parentId));
    if (parents.size > 1) { showToast("같은 계층에 있는 항목만 프레임으로 묶을 수 있어요."); return; }
    const left = Math.min.apply(null, selected.map(function (item) { return item.x; }));
    const top = Math.min.apply(null, selected.map(function (item) { return item.y; }));
    const right = Math.max.apply(null, selected.map(function (item) { return item.x + item.width; }));
    const bottom = Math.max.apply(null, selected.map(function (item) { return item.y + item.height; }));
    const parentId = parents.values().next().value || null;
    captureHistory();
    const frame = MI4MECore.normalizeObject({ id: id(), type: "frame", name: MI4MECore.nextFrameName(state.objects), parentId: parentId, x: left, y: top, width: right - left, height: bottom - top });
    const insertAt = Math.min.apply(null, selected.map(function (item) { return state.objects.indexOf(item); }));
    selected.forEach(function (item) { item.x -= left; item.y -= top; MI4MECore.setParent(item, frame.id, state.objects.concat([frame])); });
    state.objects.splice(insertAt, 0, frame);
    state.selectedObjectIds = [frame.id]; state.selectedIds = selectedImageIdsForObjects([frame.id]); state.activeId = state.selectedIds[0] || null;
    renderAll();
  }
  function cloneSceneSelection(ids, offset) {
    const roots = MI4MECore.selectionRoots(state.objects, ids).filter(function (item) { return item.type !== "auto-frame" && MI4MECore.canInteract(state.objects, item.id); });
    if (!roots.length) return;
    const originals = roots.reduce(function (all, item) { return all.concat([item], MI4MECore.descendants(state.objects, item.id)); }, []);
    const idMap = new Map(originals.map(function (item) { return [item.id, id()]; }));
    const assetMap = new Map();
    const workspaceNames = state.objects.slice();
    const copies = originals.map(function (original) {
      const copy = cloneHistoryObject(original);
      copy.id = idMap.get(original.id);
      if (copy.type === "workspace-layer") {
        copy.name = MI4MECore.nextWorkspaceLayerName(workspaceNames); workspaceNames.push(copy);
      }
      if (copy.type === "frame") {
        copy.name = MI4MECore.nextFrameName(workspaceNames); workspaceNames.push(copy);
      }
      if (copy.type === "image") {
        if (!assetMap.has(original.imageId)) {
          const source = state.images.find(function (entry) { return entry.id === original.imageId; }) || (state.objectClipboardImages || []).find(function (entry) { return entry.id === original.imageId; });
          if (source) {
            const newAssetId = id(); assetMap.set(original.imageId, newAssetId);
            const url = source.file ? URL.createObjectURL(source.file) : source.url;
            const duplicate = Object.assign({}, cloneHistoryImage(source), { id: newAssetId, name: (source.name || "이미지").replace(/(\.[^.]+)?$/, " 복사$1"), url: url, objectUrl: source.file ? url : null, sourceImage: source.sourceImage, file: source.file });
            state.images.push(duplicate);
          }
        }
        copy.imageId = assetMap.get(original.imageId) || original.imageId;
        copy.name = (original.name || "이미지").replace(/(\.[^.]+)?$/, " 복사$1");
        copy.duplicateOf = original.duplicateOf || original.id;
      }
      const parent = MI4MECore.parentId(original);
      if (parent && idMap.has(parent)) { copy.parentId = idMap.get(parent); delete copy.parentFrameId; }
      else if (parent) MI4MECore.setParent(copy, parent, state.objects);
      else if (!MI4MECore.isLogicalLayer(copy)) { copy.x += offset; copy.y += offset; }
      if (parent && idMap.has(parent) && originals.some(function (item) { return item.id === parent && item.type === "workspace-layer"; })) {
        copy.x += offset; copy.y += offset;
      }
      return copy;
    });
    copies.forEach(function (copy, index) {
      const original = originals[index], parent = MI4MECore.parentId(original);
      if (parent && idMap.has(parent)) MI4MECore.setParent(copy, idMap.get(parent), copies);
    });
    state.objects.push.apply(state.objects, copies);
    state.selectedObjectIds = roots.map(function (item) { return idMap.get(item.id); });
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
    state.activeId = state.selectedIds[0] || null;
    state.deepSelectionId = state.selectedObjectIds.length === 1 && copies.some(function (item) { return item.id === state.selectedObjectIds[0] && item.type === "image"; }) ? state.selectedObjectIds[0] : null;
    renderAll();
  }
  function copySelection() {
    if (!state.selectedObjectIds.length) return;
    if (state.selectedObjectIds.includes(AUTO_FRAME_ID)) { showToast("AUTO FRAME은 복사할 수 없어요."); return; }
    const selected = new Set(state.selectedObjectIds);
    state.objectClipboard = state.objects.filter(function (item) { return selected.has(item.id) || MI4MECore.ancestors(state.objects, item.id).some(function (parent) { return selected.has(parent.id); }); }).map(cloneHistoryObject);
    const imageIds = new Set(state.objectClipboard.filter(function (item) { return item.type === "image"; }).map(function (item) { return item.imageId; }));
    state.objectClipboardImages = state.images.filter(function (image) { return imageIds.has(image.id); }).map(cloneHistoryImage);
    showToast("선택한 개체를 복사했어요.");
  }
  function pasteSelection() {
    if (!state.objectClipboard || !state.objectClipboard.length) return false;
    const originals = state.objectClipboard;
    const idMap = new Map(originals.map(function (item) { return [item.id, id()]; }));
    const roots = originals.filter(function (item) { return !idMap.has(MI4MECore.parentId(item)); });
    if (roots.some(function (item) {
      const parent = MI4MECore.parentId(item);
      return parent && state.objects.some(function (entry) { return entry.id === parent; }) && !MI4MECore.canInteract(state.objects, parent);
    })) { showToast("잠기거나 숨겨진 레이어에는 붙여넣을 수 없어요."); return false; }
    const assetMap = new Map();
    const workspaceNames = state.objects.slice();
    captureHistory();
    const copies = originals.map(function (original) {
      const copy = cloneHistoryObject(original); copy.id = idMap.get(original.id);
      if (copy.type === "workspace-layer") {
        copy.name = MI4MECore.nextWorkspaceLayerName(workspaceNames); workspaceNames.push(copy);
      }
      if (copy.type === "frame") {
        copy.name = MI4MECore.nextFrameName(workspaceNames); workspaceNames.push(copy);
      }
      if (copy.type === "image") {
        if (!assetMap.has(original.imageId)) {
          const source = state.images.find(function (entry) { return entry.id === original.imageId; }) || (state.objectClipboardImages || []).find(function (entry) { return entry.id === original.imageId; });
          if (source) {
            const newAssetId = id(); assetMap.set(original.imageId, newAssetId);
            const url = source.file ? URL.createObjectURL(source.file) : source.url;
            state.images.push(Object.assign({}, cloneHistoryImage(source), { id: newAssetId, url: url, objectUrl: source.file ? url : null, name: (source.name || "이미지").replace(/(\.[^.]+)?$/, " 복사$1") }));
          }
        }
        copy.imageId = assetMap.get(original.imageId) || original.imageId;
      }
      const parent = MI4MECore.parentId(original);
      if (idMap.has(parent)) { copy.parentId = idMap.get(parent); delete copy.parentFrameId; }
      else { MI4MECore.setParent(copy, parent, state.objects); if (!MI4MECore.isLogicalLayer(copy) && roots.some(function (root) { return root.id === original.id; })) { copy.x += 24; copy.y += 24; } }
      if (idMap.has(parent) && originals.some(function (item) { return item.id === parent && item.type === "workspace-layer"; })) { copy.x += 24; copy.y += 24; }
      return copy;
    });
    copies.forEach(function (copy, index) {
      const parent = MI4MECore.parentId(originals[index]); if (idMap.has(parent)) MI4MECore.setParent(copy, idMap.get(parent), copies);
    });
    state.objects.push.apply(state.objects, copies);
    state.selectedObjectIds = roots.map(function (item) { return idMap.get(item.id); });
    state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds); state.activeId = state.selectedIds[0] || null;
    renderAll(); return true;
  }
  function moveSelectionZ(direction) {
    commitHistoryTransaction();
    const before = makeHistorySnapshot();
    if (!MI4MECore.stackLayers(state.objects, state.selectedObjectIds, direction, AUTO_FRAME_ID)) return;
    pushHistorySnapshot(before); renderAll();
  }
  function alignSelection(mode) {
    const items = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
    if (items.length < 2 || items.some(MI4MECore.isLogicalLayer)) return;
    const parents = new Set(items.map(MI4MECore.parentId));
    if (parents.size > 1) { showToast("같은 부모 계층의 항목끼리 정렬할 수 있어요."); return; }
    captureHistory();
    const left = Math.min.apply(null, items.map(function (item) { return item.x; }));
    const top = Math.min.apply(null, items.map(function (item) { return item.y; }));
    const right = Math.max.apply(null, items.map(function (item) { return item.x + item.width; }));
    const bottom = Math.max.apply(null, items.map(function (item) { return item.y + item.height; }));
    if (mode === "distributeH" || mode === "distributeV") {
      const horizontal = mode === "distributeH";
      const ordered = items.slice().sort(function (a, b) { return horizontal ? a.x - b.x : a.y - b.y; });
      const first = ordered[0], last = ordered[ordered.length - 1];
      const used = ordered.reduce(function (sum, item) { return sum + (horizontal ? item.width : item.height); }, 0);
      const gap = ((horizontal ? (last.x + last.width - first.x) : (last.y + last.height - first.y)) - used) / (ordered.length - 1);
      let cursor = horizontal ? first.x : first.y;
      ordered.forEach(function (item) { if (horizontal) { item.x = cursor; cursor += item.width + gap; } else { item.y = cursor; cursor += item.height + gap; } });
      renderAll(); return;
    }
    items.forEach(function (item) {
      if (mode === "left") item.x = left;
      else if (mode === "hcenter") item.x = (left + right - item.width) / 2;
      else if (mode === "right") item.x = right - item.width;
      else if (mode === "top") item.y = top;
      else if (mode === "vcenter") item.y = (top + bottom - item.height) / 2;
      else if (mode === "bottom") item.y = bottom - item.height;
    });
    renderAll();
  }
  function showContextMenu(event) {
    event.preventDefault();
    const target = event.target.closest("[data-object-id]");
    const object = target && state.objects.find(function (item) { return item.id === target.dataset.objectId; });
    if (object && !MI4MECore.canInteract(state.objects, object.id)) { $("contextMenu").hidden = true; return; }
    if (object && !state.selectedObjectIds.includes(object.id)) selectCanvasObject(object.id, false, true);
    const selection = selectedCanvasObjects();
    const images = selection.filter(function (item) { return item.type === "image"; });
    const frames = selection.filter(function (item) { return item.type === "frame"; });
    const groups = selection.filter(function (item) { return item.type === "group"; });
    const multiple = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds).length > 1;
    const menu = $("contextMenu");
    const item = function (action, label, disabled) { return '<button type="button" role="menuitem" data-context-action="' + action + '" ' + (disabled ? "disabled" : "") + '>' + label + '</button>'; };
    menu.innerHTML = [
      item("cut","잘라내기",!selection.length), item("copy","복사",!selection.length), item("paste","붙여넣기",!state.objectClipboard || !state.objectClipboard.length),
      item("duplicate","복제",!selection.length), item("delete","삭제",!selection.length), '<div class="tool-menu-separator"></div>',
      item("group","그룹으로 묶기",!multiple), item("ungroup","그룹 해제",!groups.length), item("frame-selection","선택을 프레임으로 묶기",!selection.length),
      item("align-left","왼쪽 정렬",!multiple), item("align-center","가로 중앙 정렬",!multiple), item("align-right","오른쪽 정렬",!multiple),
      item("align-top","위쪽 정렬",!multiple), item("align-vcenter","세로 중앙 정렬",!multiple), item("align-bottom","아래쪽 정렬",!multiple),
      item("distribute-h","가로 간격 균등 배치",!multiple), item("distribute-v","세로 간격 균등 배치",!multiple),
      '<div class="tool-menu-separator"></div>', item("front","맨 앞으로",!selection.length), item("back","맨 뒤로",!selection.length),
      item("toggle-lock",selection.some(function (entry) { return entry.locked; }) ? "잠금 해제" : "잠금",!selection.length),
      item("toggle-visible","숨김 / 표시",!selection.length),
      images.length ? '<div class="tool-menu-separator"></div>' + item("crop","이미지 크롭",!images.length) + item("fill","Frame 채우기",!images.length) + item("fit","Frame에 맞추기",!images.length) + item("flip-h","좌우 반전",!images.length) + item("flip-v","상하 반전",!images.length) + item("copy-adjustments","보정값 복사",!images.length) + item("paste-adjustments","보정값 붙여넣기",!state.adjustmentClipboard) : "",
    ].join("");
    const area = $("canvasArea").getBoundingClientRect();
    menu.hidden = false;
    const width = 205, height = menu.scrollHeight || 290;
    menu.style.left = Math.max(8, Math.min(area.width - width - 8, event.clientX - area.left)) + "px";
    menu.style.top = Math.max(8, Math.min(area.height - height - 8, event.clientY - area.top)) + "px";
  }
  function runContextAction(action) {
    const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
    if (action === "copy") copySelection();
    else if (action === "cut") { copySelection(); deleteSelectedCanvasObjects(); }
    else if (action === "paste") pasteSelection();
    else if (action === "duplicate") { captureHistory(); cloneSceneSelection(state.selectedObjectIds, 24); }
    else if (action === "delete") deleteSelectedCanvasObjects();
    else if (action === "group") groupSelectedObjects();
    else if (action === "ungroup") ungroupSelectedObjects();
    else if (action === "frame-selection") frameSelection();
    else if (action === "front") moveSelectionZ("front");
    else if (action === "back") moveSelectionZ("back");
    else if (action === "align-left") alignSelection("left");
    else if (action === "align-center") alignSelection("hcenter");
    else if (action === "align-right") alignSelection("right");
    else if (action === "align-top") alignSelection("top");
    else if (action === "align-vcenter") alignSelection("vcenter");
    else if (action === "align-bottom") alignSelection("bottom");
    else if (action === "distribute-h") alignSelection("distributeH");
    else if (action === "distribute-v") alignSelection("distributeV");
    else if (action === "flip-h" || action === "flip-v") {
      captureHistory(); selected.filter(function (entry) { return entry.type === "image"; }).forEach(function (entry) { const key = action === "flip-h" ? "flipX" : "flipY"; entry[key] = !entry[key]; }); renderAll();
    } else if (action === "copy-adjustments") {
      const image = state.images.find(function (entry) { return entry.id === selectedImageIdsForObjects(state.selectedObjectIds)[0]; });
      if (image) { state.adjustmentClipboard = { settings: Object.assign({}, image.settings), localAdjustments: cloneHistoryImage(image).localAdjustments }; showToast("이미지 보정값을 복사했어요."); }
    } else if (action === "paste-adjustments") {
      const ids = selectedImageIdsForObjects(state.selectedObjectIds);
      if (state.adjustmentClipboard && ids.length) {
        captureHistory();
        ids.forEach(function (imageId) {
          const image = state.images.find(function (entry) { return entry.id === imageId; });
          if (!image) return;
          ["brightness","contrast","saturation","temperature"].forEach(function (key) { image.settings[key] = state.adjustmentClipboard.settings[key] || 0; });
          image.localAdjustments = cloneHistoryImage({ localAdjustments: state.adjustmentClipboard.localAdjustments || [] }).localAdjustments;
        });
        renderAll(); updatePreview();
      }
    } else if (action === "export-image") exportByMode("selection");
    else if (action === "toggle-lock" || action === "toggle-visible") {
      captureHistory();
      const key = action === "toggle-lock" ? "locked" : "visible";
      const value = key === "locked" ? !selected.every(function (item) { return item.locked; }) : selected.every(function (item) { return item.visible === false; });
      selected.forEach(function (entry) { entry[key] = value; });
      reconcileLayerSelection();
      renderAll();
    } else if (action === "fill" || action === "fit") {
      captureHistory(); selected.filter(function (entry) { return entry.type === "image"; }).forEach(function (image) { applyImageFillMode(image, action === "fill" ? "cover" : "contain"); }); renderAll();
    } else if (action === "crop") {
      const image = selected.find(function (entry) { return entry.type === "image"; });
      if (image) { const frame = wrapImageInFrame(image); if (frame) enterCropMode(frame.id, image.id); }
    }
  }
  function blobToDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(reader.error || new Error("이미지 데이터를 읽지 못했어요.")); };
      reader.readAsDataURL(blob);
    });
  }
  async function saveProjectInfo() {
    try {
      const images = await Promise.all(state.images.map(async function (image) {
        const blob = image.file || await fetch(image.url).then(function (response) { if (!response.ok) throw new Error("이미지 데이터를 읽지 못했어요."); return response.blob(); });
        return { id: image.id, name: image.name, width: image.width, height: image.height, size: image.size, type: blob.type || "image/png",
          dataUrl: await blobToDataUrl(blob), settings: Object.assign({}, image.settings), localAdjustments: cloneHistoryImage(image).localAdjustments || [] };
      }));
      const watermark = Object.assign({}, state.watermark);
      if (watermark.logo) {
        const logo = watermark.logo;
        const source = MI4MECore.watermarkLogoSource(logo);
        if (source) {
          const dataUrl = logo.dataUrl || await fetch(source).then(function (response) {
            if (!response.ok) throw new Error("기본 워터마크 로고를 읽지 못했어요.");
            return response.blob();
          }).then(blobToDataUrl);
          watermark.logo = { name: logo.name, width: logo.width, height: logo.height, dataUrl: dataUrl };
        } else watermark.logo = null;
      }
      const project = { app: "MI4ME", kind: "mi4me-project", version: 3, projectName: $("projectName").value.trim() || "프로젝트", toolbarCollapsed: state.toolbarCollapsed,
        accentColor: state.accentColor, appearanceMode: state.appearanceMode, smartSelection: state.smartSelection,
        exportDestination: MI4MEExportDestination.normalize(state.exportDestination),
        output: Object.assign({}, state.output), exportMode: state.exportMode, packaging: state.packaging, watermark: watermark, autoFrame: Object.assign({}, state.autoFrame), images: images, objects: state.objects.map(cloneHistoryObject), selectedObjectIds: state.selectedObjectIds.slice(), selectedIds: state.selectedIds.slice() };
      await flushPreferences();
      const blob = new Blob([JSON.stringify(project)], { type: "application/json" });
      const filename = (project.projectName.replace(/[^a-z0-9가-힣-_]+/gi, "-").replace(/^-+|-+$/g, "") || "mi4me-project") + ".mi4me.json";
      downloadBlob(blob, filename);
      updateStatus("프로젝트 저장됨"); showToast("이미지 원본과 편집 상태를 프로젝트 파일로 저장했어요.");
    } catch (error) {
      console.error(error); updateStatus("프로젝트 저장 실패"); showToast("프로젝트 파일을 저장하지 못했어요.");
    }
  }
  async function loadProjectFile(file) {
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.app !== "MI4ME" || !Array.isArray(data.images) || !Array.isArray(data.objects)) throw new Error("지원하지 않는 MI4ME 프로젝트 파일이에요.");
      const loadedImages = await Promise.all(data.images.map(async function (saved) {
        if (!saved.dataUrl) throw new Error("프로젝트에 원본 이미지가 포함되어 있지 않아요.");
        const blob = await fetch(saved.dataUrl).then(function (response) { return response.blob(); });
        const objectUrl = URL.createObjectURL(blob);
        const sourceImage = await new Promise(function (resolve, reject) {
          const image = new Image(); image.onload = function () { resolve(image); }; image.onerror = function () { reject(new Error(saved.name + " 이미지를 열지 못했어요.")); }; image.src = objectUrl;
        });
        return { id: saved.id || id(), name: saved.name || "이미지", width: Number(saved.width) || sourceImage.naturalWidth, height: Number(saved.height) || sourceImage.naturalHeight,
          size: Number(saved.size) || blob.size, url: objectUrl, objectUrl: objectUrl, file: blob, sourceImage: sourceImage,
          settings: Object.assign(settingDefaults(sourceImage.naturalWidth, sourceImage.naturalHeight), saved.settings || {}), localAdjustments: saved.localAdjustments || [], demo: false };
      }));
      state.images.forEach(function (image) { if (image.objectUrl) URL.revokeObjectURL(image.objectUrl); });
      state.images = loadedImages;
      state.autoFrame = { id: AUTO_FRAME_ID, layoutOrigin: data.autoFrame && data.autoFrame.layoutOrigin || null };
      await applyPreferences(data);
      if (!data.exportMode) state.exportMode = "all";
      state.objects = MI4MECore.normalizeScene(data.objects);
      ensureAutoFrameNode();
      const validObjectIds = new Set(state.objects.map(function (item) { return item.id; }));
      const validImageIds = new Set(state.images.map(function (item) { return item.id; }));
      state.selectedObjectIds = (data.selectedObjectIds || []).filter(function (objectId) { return validObjectIds.has(objectId); });
      state.selectedIds = (data.selectedIds || []).filter(function (imageId) { return validImageIds.has(imageId); });
      if (!state.selectedObjectIds.length && !state.selectedIds.length) state.selectedObjectIds = [AUTO_FRAME_ID];
      if (state.selectedObjectIds.includes(AUTO_FRAME_ID)) state.selectedIds = [];
      else state.selectedIds = Array.from(new Set(state.selectedIds.concat(selectedImageIdsForObjects(state.selectedObjectIds))));
      state.activeId = state.selectedObjectIds.includes(AUTO_FRAME_ID) ? null : (state.selectedIds[0] || null);
      reconcileLayerSelection();
      state.deepSelectionId = null; state.imageEditId = null; state.editMode = "select"; state.activeTool = "select";
      $("formatSelect").value = state.output.format; $("qualitySlider").value = Math.round(state.output.quality * 100);
      if (data.projectName) $("projectName").value = data.projectName;
      watermarkLogoRequest++; refreshWatermark();
      setExportMode(state.exportMode);
      setPackaging(state.packaging);
      state.history = []; state.future = []; historyTransaction = null;
      renderAll(); fitCanvasToContent(); updateOutputSettings(); updateStatus("프로젝트 불러옴");
      await flushPreferences();
      showToast("프로젝트와 이미지 " + loadedImages.length + "개를 열었어요." +
        (data.exportDestination && !state.exportDestination ? " 저장 폴더에 접근할 수 없어 로컬 저장을 사용합니다." : ""));
    } catch (error) {
      console.error(error); showToast(error.message || "프로젝트 파일을 열지 못했어요.");
    } finally { $("projectFileInput").value = ""; }
  }
  function downloadBlob(blob, filename) {
    const link = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1500);
  }
  const crcTable = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    return table;
  })();
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function safeFilename(name, extension) {
    const base = name.replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]/g, "-").trim() || "mi4me-image";
    return base + extension;
  }
  function makeZip(files) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const enc = new TextEncoder();
    files.forEach(function (file) {
      const nameBytes = enc.encode(file.name);
      const data = file.bytes;
      const crc = crc32(data);
      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); lv.setUint16(10, dosTime, true); lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true); lv.setUint16(28, 0, true); local.set(nameBytes, 30);
      localParts.push(local, data);
      const central = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true); cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true); cv.setUint16(28, nameBytes.length, true); cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true); cv.setUint16(34, 0, true); cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true); cv.setUint32(42, offset, true); central.set(nameBytes, 46);
      centralParts.push(central);
      offset += local.length + data.length;
    });
    const centralSize = centralParts.reduce(function (total, part) { return total + part.length; }, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(4, 0, true); ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true); ev.setUint16(20, 0, true);
    return new Blob(localParts.concat(centralParts, [end]), { type: "application/zip" });
  }
  async function loadSourceImage(record) {
    if (record.sourceImage && record.sourceImage.complete && record.sourceImage.naturalWidth) return record.sourceImage;
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { record.sourceImage = image; resolve(image); };
      image.onerror = function () { reject(new Error(record.name + " 이미지를 열 수 없어요.")); };
      image.src = record.url;
    });
  }
  function clipToAncestorFrames(context, item) {
    const inverse = MI4MECore.invert(MI4MECore.worldMatrix(state.objects, item.id));
    MI4MECore.ancestors(state.objects, item.id).filter(function (parent) { return parent.type === "frame"; }).forEach(function (frame) {
      const matrix = MI4MECore.multiply(inverse, MI4MECore.worldMatrix(state.objects, frame.id));
      const corners = [{ x: 0, y: 0 }, { x: frame.width, y: 0 }, { x: frame.width, y: frame.height }, { x: 0, y: frame.height }];
      context.beginPath();
      corners.forEach(function (corner, index) {
        const point = MI4MECore.transformPoint(matrix, corner);
        if (index) context.lineTo(point.x, point.y); else context.moveTo(point.x, point.y);
      });
      context.closePath(); context.clip();
    });
  }
  async function drawSceneItem(context, item, scale, rootFrame) {
    if (!item || item.visible === false) return;
    context.save();
    context.globalAlpha *= Number.isFinite(Number(item.opacity)) ? item.opacity : 1;
    if (rootFrame) {
      clipToAncestorFrames(context, item);
      context.save();
      context.globalAlpha *= Number.isFinite(Number(item.backgroundOpacity)) ? item.backgroundOpacity : 1;
      context.fillStyle = item.backgroundColor || rootFrame.backgroundColor || "#ffffff";
      context.fillRect(0, 0, rootFrame.width, rootFrame.height);
      context.restore();
      context.beginPath(); context.rect(0, 0, rootFrame.width, rootFrame.height); context.clip();
      for (const child of MI4MECore.childrenOf(state.objects, rootFrame.id)) await drawSceneItem(context, child, scale, null);
      context.restore(); return;
    }
    const angle = (Number(item.rotation) || 0) * Math.PI / 180;
    context.translate(item.x + item.width / 2, item.y + item.height / 2);
    context.rotate(angle);
    context.translate(-item.width / 2, -item.height / 2);
    if (item.type === "frame") {
      context.save();
      context.fillStyle = item.backgroundColor || "#ffffff";
      context.globalAlpha *= Number.isFinite(Number(item.backgroundOpacity)) ? item.backgroundOpacity : 1;
      context.fillRect(0, 0, item.width, item.height);
      context.restore();
      context.beginPath(); context.rect(0, 0, item.width, item.height); context.clip();
      for (const child of MI4MECore.childrenOf(state.objects, item.id)) await drawSceneItem(context, child, scale, null);
    } else if (item.type === "image") {
      const record = state.images.find(function (image) { return image.id === item.imageId; });
      if (record) {
        const source = await loadSourceImage(record);
        const width = Math.max(1, Math.round(item.width * scale)), height = Math.max(1, Math.round(item.height * scale));
        const fit = item.fillMode || (MI4MECore.parentId(item) ? "cover" : "original");
        const ratio = fit === "contain" ? Math.min(width / source.naturalWidth, height / source.naturalHeight) : Math.max(width / source.naturalWidth, height / source.naturalHeight);
        let destination = { x: (width - source.naturalWidth * ratio) / 2, y: (height - source.naturalHeight * ratio) / 2,
          width: source.naturalWidth * ratio, height: source.naturalHeight * ratio };
        if (fit === "original") destination = { x: 0, y: 0, width: source.naturalWidth * scale, height: source.naturalHeight * scale };
        if (fit === "stretch") destination = { x: 0, y: 0, width: width, height: height };
        if (item.cropRect) {
          const crop = item.cropRect;
          destination = { x: -crop.x * width / crop.width, y: -crop.y * height / crop.height,
            width: width / crop.width, height: height / crop.height };
        }
        const processed = renderAdjustedCanvas(source, record, width, height, destination, sharedAdjustmentsForPlacement(item));
        context.save();
        context.beginPath(); context.rect(0, 0, item.width, item.height); context.clip();
        if (item.flipX || item.flipY) { context.translate(item.flipX ? item.width : 0, item.flipY ? item.height : 0); context.scale(item.flipX ? -1 : 1, item.flipY ? -1 : 1); }
        if (item.imageRotation) {
          context.translate(item.width / 2, item.height / 2); context.rotate(Number(item.imageRotation) * Math.PI / 180);
          context.translate(-item.width / 2, -item.height / 2);
        }
        if (fit === "tile") {
          const patternCanvas = renderAdjustedCanvas(source, record, source.naturalWidth, source.naturalHeight, { x: 0, y: 0, width: source.naturalWidth, height: source.naturalHeight }, sharedAdjustmentsForPlacement(item));
          const pattern = context.createPattern(patternCanvas, "repeat");
          if (pattern) { context.fillStyle = pattern; context.fillRect(0, 0, item.width, item.height); }
        } else {
          context.drawImage(processed, 0, 0, width, height, 0, 0, item.width, item.height);
        }
        context.restore();
      }
    } else if (item.type === "group") {
      for (const child of MI4MECore.childrenOf(state.objects, item.id)) await drawSceneItem(context, child, scale, null);
    } else if (item.type === "rect" || item.type === "ellipse") {
      context.fillStyle = item.fillColor || "rgba(42,69,54,.04)";
      context.strokeStyle = item.strokeColor || "#404b44"; context.lineWidth = Number(item.strokeWidth) || 2;
      if (item.type === "ellipse") { context.beginPath(); context.ellipse(item.width / 2, item.height / 2, item.width / 2, item.height / 2, 0, 0, Math.PI * 2); context.fill(); context.stroke(); }
      else { context.fillRect(0, 0, item.width, item.height); context.strokeRect(0, 0, item.width, item.height); }
    } else if (item.type === "line" || item.type === "arrow") {
      context.strokeStyle = item.strokeColor || "#35423a"; context.lineWidth = Number(item.strokeWidth) || 3;
      context.beginPath(); context.moveTo(0, 0); context.lineTo(item.width, item.height); context.stroke();
      if (item.type === "arrow") { const angle = Math.atan2(item.height, item.width), size = 12; context.beginPath(); context.moveTo(item.width, item.height); context.lineTo(item.width - size * Math.cos(angle - .45), item.height - size * Math.sin(angle - .45)); context.moveTo(item.width, item.height); context.lineTo(item.width - size * Math.cos(angle + .45), item.height - size * Math.sin(angle + .45)); context.stroke(); }
    } else if (item.type === "pen") {
      const points = item.points || []; if (points.length) { context.strokeStyle = item.strokeColor || "#26352c"; context.lineWidth = Number(item.strokeWidth) || 3; context.lineCap = "round"; context.lineJoin = "round"; context.beginPath(); context.moveTo(points[0].x, points[0].y); points.slice(1).forEach(function (point) { context.lineTo(point.x, point.y); }); context.stroke(); }
    } else if (item.type === "text") {
      context.fillStyle = item.fillColor || "#29352e"; context.font = (Number(item.fontSize) || 32) + "px sans-serif"; context.textBaseline = "top"; context.fillText(item.text || "", 0, 0, item.width);
    }
    context.restore();
  }
  async function renderFrameBlob(frame, output, watermark) {
    output = output || state.output;
    const scale = Math.max(1, Number(output.scale) || 1);
    const bounds = imageExportBounds(frame);
    const width = Math.max(1, Math.round(bounds.width * scale));
    const height = Math.max(1, Math.round(bounds.height * scale));
    const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("캔버스를 만들지 못했어요.");
    context.scale(scale, scale);
    rotateFrameOutput(context, frame, bounds);
    await drawSceneItem(context, frame, scale, { id: frame.id, width: frame.width, height: frame.height, rotation: frame.rotation, backgroundColor: frame.backgroundColor });
    await drawWatermark(context, frame.width, frame.height, watermark, frame.opacity);
    return new Promise(function (resolve, reject) { canvas.toBlob(function (blob) { if (blob) resolve(blob); else reject(new Error("프레임 출력에 실패했어요.")); }, output.format, output.quality); });
  }
  function imageExportUnit(item) {
    if (item.cropRect) return item;
    const image = state.images.find(function (entry) { return entry.id === item.imageId; });
    if (!image || !image.width || !image.height || !["cover", "contain"].includes(item.fillMode)) return item;
    const scale = (item.fillMode === "contain" ? Math.min : Math.max)(item.width / image.width, item.height / image.height);
    const width = image.width * scale, height = image.height * scale;
    return Object.assign({}, item, { x: item.x + (item.width - width) / 2, y: item.y + (item.height - height) / 2,
      width: width, height: height, pixelScale: scale, fillMode: "stretch" });
  }
  function imageExportSize(item) {
    const pixelScale = Number(item.pixelScale) > 0 ? Number(item.pixelScale) : 1;
    const bounds = imageExportBounds(item);
    return { width: Math.max(1, Math.round(bounds.width / pixelScale)), height: Math.max(1, Math.round(bounds.height / pixelScale)) };
  }
  function imageExportBounds(item) {
    const angle = (Number(item.rotation) || 0) * Math.PI / 180;
    const cos = Math.abs(Math.cos(angle)), sin = Math.abs(Math.sin(angle));
    return { width: item.width * cos + item.height * sin, height: item.width * sin + item.height * cos };
  }
  function rotateFrameOutput(context, frame, bounds) {
    context.translate(bounds.width / 2, bounds.height / 2);
    context.rotate((Number(frame.rotation) || 0) * Math.PI / 180);
    context.translate(-frame.width / 2, -frame.height / 2);
  }
  async function renderPreviewCanvas(item, width, height, watermark) {
    if (item.type === "image") item = imageExportUnit(item);
    const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("캔버스를 만들지 못했어요.");
    const bounds = item.type === "image" || item.type === "frame" ? imageExportBounds(item) : item;
    const sx = width / bounds.width, sy = height / bounds.height;
    context.scale(sx, sy);
    if (item.type === "frame") {
      rotateFrameOutput(context, item, bounds);
      await drawSceneItem(context, item, Math.max(sx, sy), item);
      await drawWatermark(context, item.width, item.height, watermark, item.opacity);
    }
    else if (item.type === "image") {
      const centered = Object.assign({}, item, { x: (bounds.width - item.width) / 2, y: (bounds.height - item.height) / 2 });
      await drawSceneItem(context, centered, Math.max(sx, sy), null);
      context.save(); context.transform.apply(context, MI4MECore.localMatrix(centered));
      await drawWatermark(context, item.width, item.height, watermark, item.opacity);
      context.restore();
    } else {
      context.transform.apply(context, MI4MECore.invert(MI4MECore.localMatrix(item)));
      await drawSceneItem(context, item, Math.max(sx, sy), null);
    }
    return canvas;
  }
  async function renderExportBlob(item, output, watermark) {
    output = output || state.output;
    if (item.type === "frame") return renderFrameBlob(item, output, watermark);
    const size = imageExportSize(imageExportUnit(item));
    // Explicit image exports use the image's own bounds, even when it belongs to a frame.
    const canvas = await renderPreviewCanvas(item, size.width, size.height, watermark);
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) { if (blob) resolve(blob); else reject(new Error("이미지 출력에 실패했어요.")); }, output.format, output.quality);
    });
  }
  async function exportObjects(items) {
    if (state.exporting) return;
    if (!items.length) { showToast("내보낼 수 있는 표시된 레이어를 선택해 주세요."); return; }
    state.exporting = true; document.body.classList.add("is-exporting");
    const files = [], errors = [], names = new Set();
    const packaging = state.packaging;
    const watermark = state.watermark;
    const projectName = $("projectName").value.trim() || "MI4ME";
    let directory = null, fallback = false;
    async function saveExportBlob(blob, name) {
      if (directory) {
        try { await exportDestination.write(directory, blob, name); return; }
        catch (error) {
          console.warn("폴더 저장 실패", error);
          directory = null; fallback = true; exportDestination.invalidate();
        }
      }
      downloadBlob(blob, name);
    }
    try {
      // Request permission while the export click still has user activation.
      if (exportDestination.handle) {
        if (await exportDestination.authorize()) directory = exportDestination.handle;
        else fallback = true;
      }
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        try {
          const output = Object.assign({}, outputSettingsForObject(item));
          const ext = output.format === "image/png" ? ".png" : output.format === "image/webp" ? ".webp" : ".jpg";
          const blob = await renderExportBlob(item, output, watermark);
          let name = safeFilename(item.name || "Layer", ext), suffix = 2;
          const base = name.slice(0, -ext.length);
          while (names.has(name.toLowerCase())) name = base + "-" + suffix++ + ext;
          names.add(name.toLowerCase());
          if (packaging === "zip") files.push({ name: name, bytes: new Uint8Array(await blob.arrayBuffer()) });
          else { await saveExportBlob(blob, name); files.push({ name: name }); }
        } catch (error) { console.error(error); errors.push(item.name); }
        await new Promise(function (resolve) { requestAnimationFrame(resolve); });
      }
      if (packaging === "zip" && files.length) await saveExportBlob(makeZip(files), safeFilename(projectName, ".zip"));
      const downloadHint = packaging === "individual" && files.length > 1 ? " · 여러 파일 다운로드 허용이 필요할 수 있어요." : "";
      showToast(files.length + "개 내보냄" + (errors.length ? " · " + errors.length + "개 실패" : "") +
        (fallback ? " · 폴더 접근이 없어 브라우저 다운로드로 전환했어요." : "") + downloadHint);
    } finally {
      state.exporting = false; document.body.classList.remove("is-exporting");
    }
  }
  function setPackaging(value) {
    state.packaging = value === "zip" ? "zip" : "individual";
    $("packageIndividual").setAttribute("aria-pressed", String(state.packaging === "individual"));
    $("packageZip").setAttribute("aria-pressed", String(state.packaging === "zip"));
    schedulePreferencesSave();
  }
  function setExportMode(mode) {
    const labels = { selection: "선택 내보내기", layers: "레이어 내보내기", all: "모두 내보내기" };
    state.exportMode = Object.prototype.hasOwnProperty.call(labels, mode) ? mode : "all";
    $("exportModeLabel").textContent = labels[state.exportMode];
    $("exportModeMenu").querySelectorAll("[data-export-mode]").forEach(function (button) {
      button.setAttribute("aria-checked", String(button.dataset.exportMode === state.exportMode));
    });
    closeExportMenu();
    schedulePreferencesSave();
  }
  function closeExportMenu() {
    $("exportModeMenu").hidden = true; $("exportMenuToggle").setAttribute("aria-expanded", "false");
  }
  function exportByMode(mode) {
    let selected = state.selectedObjectIds;
    if (!selected.length && state.selectedIds.length) {
      selected = state.selectedIds.map(primaryImagePlacement).filter(Boolean).map(function (item) { return item.id; });
    }
    return exportObjects(MI4MECore.exportTargets(state.objects, selected, mode, AUTO_FRAME_ID));
  }
  function outputSettingsForObject(item) {
    if (isInAutoFrame(item) && state.autoFrame.output) return state.autoFrame.output;
    const layer = workspaceLayerForPlacement(item);
    return layer && layer.output ? layer.output : state.output;
  }
  function updateOutputSettings() {
    state.output.format = $("formatSelect").value;
    state.output.quality = Number($("qualitySlider").value) / 100;
    $("qualityOutput").value = Math.round(state.output.quality * 100) + "%";
    $("qualityControl").style.display = state.output.format === "image/png" ? "none" : "flex";
    schedulePreferencesSave();
  }
  function updateAutoFrameOutputSettings() {
    state.autoFrame.output.format = $("autoFormatSelect").value;
    state.autoFrame.output.quality = Number($("autoQualitySlider").value) / 100;
    $("autoQualityOutput").value = Math.round(state.autoFrame.output.quality * 100) + "%";
    $("autoQualityControl").style.display = state.autoFrame.output.format === "image/png" ? "none" : "flex";
    schedulePreferencesSave();
  }
  function updateWorkspaceLayerOutputSettings() {
    const layer = selectedWorkspaceLayerForProperties();
    if (!layer || MI4MECore.isLocked(state.objects, layer.id)) return;
    const output = layer.output || (layer.output = { format: "image/png", quality: 0.9 });
    output.format = ["image/png", "image/jpeg", "image/webp"].includes($("layerFormatSelect").value)
      ? $("layerFormatSelect").value : "image/png";
    output.quality = Math.max(0.1, Math.min(1, Number($("layerQualitySlider").value) / 100 || 0.9));
    $("layerQualityOutput").value = Math.round(output.quality * 100) + "%";
    $("layerQualityControl").style.display = output.format === "image/png" ? "none" : "flex";
  }
  function wireEvents() {
    wireThemeSettings();
    wireSettingsPopover();
    wireWatermarkEvents();
    $("smartSelectionToggle").addEventListener("change", function (event) {
      state.smartSelection = event.target.checked;
      smartSelectionNotice = "";
      if (!state.smartSelection) cancelSmartSelectionProcessing(true);
      schedulePreferencesSave();
      renderProperties();
    });
    if (window.addEventListener) window.addEventListener("pagehide", function () { flushPreferences(); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flushPreferences(); });
    const rotationEditor = $("rotationEditor"), rotationInput = $("rotationAngleInput");
    rotationEditor.addEventListener("pointerdown", function (event) { event.stopPropagation(); });
    rotationEditor.addEventListener("wheel", function (event) { event.stopPropagation(); });
    rotationInput.addEventListener("input", function () { rotationInput.setAttribute("aria-invalid", "false"); });
    rotationInput.addEventListener("keydown", function (event) {
      event.stopPropagation();
      if (event.key === "Enter") { event.preventDefault(); finishRotationEditor(true, true); }
      if (event.key === "Escape") { event.preventDefault(); finishRotationEditor(false); }
    });
    rotationInput.addEventListener("blur", function () { finishRotationEditor(true, false); });
    document.addEventListener("pointerdown", function (event) {
      if (rotationEditId && !event.target.closest(".rotation-editor")) finishRotationEditor(true, false);
    }, true);
    const autoControls = $("autoAdjustmentControls");
    ["brightness","contrast","saturation","temperature"].forEach(function (key) {
      const label = $(key + "Slider").closest(".slider-control").cloneNode(true);
      label.querySelectorAll("[id]").forEach(function (node) { node.id = "auto-" + node.id; });
      autoControls.appendChild(label);
    });
    const autoReset = document.createElement("button");
    autoReset.type = "button"; autoReset.className = "reset-adjustments"; autoReset.textContent = "공유 보정값 초기화";
    autoControls.appendChild(autoReset);
    autoReset.addEventListener("click", function () {
      captureHistory();
      state.autoFrame.adjustments = MI4MECore.normalizeAdjustments();
      renderProperties(); updatePreview();
    });
    const workspaceControls = $("workspaceAdjustmentControls");
    ["brightness","contrast","saturation","temperature"].forEach(function (key) {
      const label = $(key + "Slider").closest(".slider-control").cloneNode(true);
      label.querySelectorAll("[id]").forEach(function (node) { node.id = "layer-" + node.id; });
      workspaceControls.appendChild(label);
    });
    const workspaceReset = document.createElement("button");
    workspaceReset.type = "button"; workspaceReset.className = "reset-adjustments"; workspaceReset.textContent = "공유 보정값 초기화";
    workspaceControls.appendChild(workspaceReset);
    workspaceReset.addEventListener("click", function () {
      const layer = selectedWorkspaceLayerForProperties();
      if (!layer || MI4MECore.isLocked(state.objects, layer.id)) return;
      captureHistory();
      layer.sharedAdjustments = MI4MECore.normalizeAdjustments();
      renderProperties(); updatePreview();
    });
    $("importButton").addEventListener("click", openFilePicker);
    $("addImageButton").addEventListener("click", createWorkspaceLayer);
    $("fileInput").addEventListener("change", function (event) {
      addFiles(event.target.files);
    });
    $("exportButton").addEventListener("click", function () { closeExportMenu(); exportByMode(state.exportMode); });
    $("exportMenuToggle").addEventListener("click", function () {
      const menu = $("exportModeMenu"), open = menu.hidden;
      menu.hidden = !open; $("exportMenuToggle").setAttribute("aria-expanded", String(open));
      if (open) {
        const active = menu.querySelector('[aria-checked="true"]');
        if (active) active.focus();
      }
    });
    $("exportModeMenu").querySelectorAll("[data-export-mode]").forEach(function (button) {
      button.addEventListener("click", function () { setExportMode(button.dataset.exportMode); $("exportMenuToggle").focus(); });
    });
    $("exportModeMenu").addEventListener("keydown", function (event) {
      if (event.key === "Escape") { event.preventDefault(); closeExportMenu(); $("exportMenuToggle").focus(); }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const buttons = Array.from($("exportModeMenu").querySelectorAll("[data-export-mode]"));
        const index = buttons.indexOf(document.activeElement);
        buttons[(index + (event.key === "ArrowDown" ? 1 : buttons.length - 1)) % buttons.length].focus();
      }
    });
    document.addEventListener("click", function (event) { if (!event.target.closest("#exportSplit")) closeExportMenu(); });
    $("packageIndividual").addEventListener("click", function () { setPackaging("individual"); });
    $("packageZip").addEventListener("click", function () { setPackaging("zip"); });
    $("saveProject").addEventListener("click", saveProjectInfo);
    $("searchInput").addEventListener("input", function (event) { state.search = event.target.value.trim().toLowerCase(); renderImageList(); });
    $("selectAllButton").addEventListener("click", function () {
      state.selectedIds = state.images.filter(function (img) { return canEditImage(img.id); }).map(function (img) { return img.id; });
      state.selectedObjectIds = [];
      state.activeId = state.selectedIds[0] || null;
      renderAll();
    });
    $("fitButton").addEventListener("click", function () { fitCanvasToContent(); });
    $("collapseToolbar").addEventListener("click", function () { setToolbarCollapsed(true); });
    $("restoreToolbar").addEventListener("click", function () { setToolbarCollapsed(false); });
    $("selectionZoomButton").addEventListener("click", zoomToSelection);
    $("zoom100Button").addEventListener("click", function () { setCanvasZoom(1); });
    $("zoomIn").addEventListener("click", function () { setCanvasZoom(state.canvasZoom * 1.2); });
    $("zoomOut").addEventListener("click", function () { setCanvasZoom(state.canvasZoom / 1.2); });
    $("zoomValue").addEventListener("focus", function (event) { event.target.select(); });
    $("zoomValue").addEventListener("keydown", function (event) {
      if (event.key === "Enter") { event.preventDefault(); applyZoomInput(); event.target.blur(); }
      if (event.key === "Escape") { event.target.value = Math.round(state.canvasZoom * 100) + "%"; event.target.blur(); }
    });
    $("zoomValue").addEventListener("change", applyZoomInput);
    document.querySelectorAll(".tool-main[data-tool]").forEach(function (button) {
      button.addEventListener("click", function () { setActiveTool(button.dataset.tool); });
    });
    document.querySelectorAll(".tool-caret[data-menu]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        if (!$("toolMenu").hidden && $("toolMenu").dataset.menu === button.dataset.menu) closeToolMenu();
        else { $("toolMenu").dataset.menu = button.dataset.menu; openToolMenu(button.dataset.menu, button); }
      });
    });
    $("toolMenu").addEventListener("click", function (event) {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      closeToolMenu();
      if (action.indexOf("tool:") === 0) { setActiveTool(action.slice(5)); return; }
      if (action.indexOf("frame:") === 0) {
        const parts = action.split(":");
        const height = Number(parts.pop()), width = Number(parts.pop());
        parts.shift();
        addFrame(width, height, parts.join(":"));
        return;
      }
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".tool-menu") && !event.target.closest(".tool-caret")) closeToolMenu();
      if (!event.target.closest(".context-menu")) $("contextMenu").hidden = true;
    });
    document.querySelectorAll(".frame-preset").forEach(function (button) {
      button.addEventListener("click", function () { addFrame(Number(button.dataset.width), Number(button.dataset.height), button.dataset.name); });
    });
    $("deleteCanvasObjects").addEventListener("click", deleteSelectedCanvasObjects);
    $("projectFileInput").addEventListener("change", function (event) { if (event.target.files[0]) loadProjectFile(event.target.files[0]); });
    $("loadProject").addEventListener("click", function () { $("projectFileInput").click(); });
    document.querySelectorAll(".numeric-select-input").forEach(function (input) {
      const selectAll = function () {
        requestAnimationFrame(function () { input.select(); });
      };
      input.addEventListener("focus", selectAll);
      input.addEventListener("click", selectAll);
      input.addEventListener("input", function () {
        const cursor = input.selectionStart;
        const nextValue = sanitizeNumericText(input.value, input.inputMode === "decimal");
        if (nextValue === input.value) return;
        const nextCursor = sanitizeNumericText(input.value.slice(0, cursor), input.inputMode === "decimal").length;
        input.value = nextValue;
        input.setSelectionRange(nextCursor, nextCursor);
      });
    });
    ["objectWidth","objectHeight"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function () {
        const key = fieldId === "objectWidth" ? "width" : "height";
        const value = Math.max(1, Math.min(10000, Math.round(Number($(fieldId).value) || 1)));
        const targets = selectedCanvasObjects().filter(function (item) { return item.type !== "pen"; });
        if (!targets.some(function (item) { return item[key] !== value; })) { commitHistoryTransaction(); return; }
        captureHistory();
        targets.forEach(function (item) {
          const oldWidth = item.width, oldHeight = item.height;
          if (item.type === "frame" && item.sizeMode === "linked") item.sizeMode = "independent";
          item[key] = value;
          if (item.type === "frame") item.aspectRatio = item.width / Math.max(1, item.height);
          if (item.type === "image" && state.locked) {
            const ratio = oldWidth / Math.max(1, oldHeight);
            if (key === "width") item.height = Math.max(1, Math.round(value / ratio));
            else item.width = Math.max(1, Math.round(value * ratio));
          }
          if (item.type === "image") {
            const image = state.images.find(function (entry) { return entry.id === item.imageId; });
            if (image) {
              item.pixelScale = item.pixelScale || (oldWidth / Math.max(1, image.width));
              image.settings.width = Math.max(1, Math.round(item.width / item.pixelScale));
              image.settings.height = Math.max(1, Math.round(item.height / item.pixelScale));
            }
            updatePlacementFocalPoint(item);
          }
        });
        renderAll();
      });
    });
    ["frameWidth","frameHeight"].forEach(function (fieldId) {
      const key = fieldId === "frameWidth" ? "width" : "height";
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function () {
        const frame = selectedCanvasObjects().find(function (item) { return item.type === "frame"; });
        if (!frame) return;
        const value = Math.max(1, Math.min(10000, Math.round(Number($(fieldId).value) || 1)));
        if (frame[key] === value) { commitHistoryTransaction(); return; }
        beginHistoryTransaction();
        const ratio = frame.width / Math.max(1, frame.height);
        if (frame.sizeMode === "linked") frame.sizeMode = "independent";
        frame.layoutManaged = false;
        if (frame.aspectLocked !== false) {
          const pairedKey = key === "width" ? "height" : "width";
          const dimensionLimit = key === "width" ? Math.floor(10000 * ratio) : Math.floor(10000 / ratio);
          frame[key] = Math.min(value, dimensionLimit, 10000);
          frame[pairedKey] = Math.max(1, Math.round(key === "width" ? frame.width / ratio : frame.height * ratio));
        } else {
          frame[key] = value;
        }
        frame.aspectRatio = frame.width / Math.max(1, frame.height);
        renderAll();
        commitHistoryTransaction();
      });
    });
    $("frameAspectRatio").addEventListener("change", function (event) {
      const frame = selectedCanvasObjects().find(function (item) { return item.type === "frame"; });
      if (!frame) return;
      const ratioParts = event.target.value.split(":").map(Number);
      if (event.target.value !== "custom" && (ratioParts.length !== 2 || !ratioParts[0] || !ratioParts[1])) return;
      captureHistory();
      if (event.target.value === "custom") {
        frame.aspectLocked = false;
      } else {
        frame.aspectLocked = true;
        frame.height = Math.max(1, Math.min(10000, Math.round(frame.width * ratioParts[1] / ratioParts[0])));
      }
      if (frame.sizeMode === "linked") frame.sizeMode = "independent";
      frame.layoutManaged = false;
      frame.aspectRatio = frame.width / Math.max(1, frame.height);
      renderAll();
    });
    $("frameAspectLock").addEventListener("click", function () {
      const frame = selectedCanvasObjects().find(function (item) { return item.type === "frame"; });
      if (!frame) return;
      captureHistory();
      const wasLocked = frame.aspectLocked !== false;
      frame.aspectLocked = !wasLocked;
      frame.aspectRatio = frame.width / Math.max(1, frame.height);
      renderProperties();
    });
    ["objectX","objectY","objectRotation","objectOpacity"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function () {
        const key = ({ objectX: "x", objectY: "y", objectRotation: "rotation", objectOpacity: "opacity" })[fieldId];
        const raw = Number($(fieldId).value);
        const rotation = key === "rotation" ? MI4MECore.parseRotationAngle($(fieldId).value) : null;
        if (key === "rotation" && rotation === null) { renderProperties(); return; }
        const value = key === "rotation" ? rotation : key === "opacity" ? Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 100)) / 100 : (Number.isFinite(raw) ? raw : 0);
        const targets = selectedCanvasObjects();
        if (!targets.length) return;
        beginHistoryTransaction();
        targets.forEach(function (item) {
          item[key] = value;
          if (item.type === "frame" && key === "x" || item.type === "frame" && key === "y") item.layoutManaged = false;
        });
        renderAll();
        commitHistoryTransaction();
      });
    });
    ["imageObjectRotation","imageObjectOpacity"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function () {
        const key = fieldId === "imageObjectRotation" ? "rotation" : "opacity";
        const raw = Number($(fieldId).value);
        const rotation = key === "rotation" ? MI4MECore.parseRotationAngle($(fieldId).value) : null;
        if (key === "rotation" && rotation === null) { renderProperties(); return; }
        const value = key === "rotation" ? rotation : Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 100)) / 100;
        const targets = selectedImagePlacements();
        if (!targets.length) return;
        beginHistoryTransaction();
        targets.forEach(function (item) { item[key] = value; });
        renderAll();
        commitHistoryTransaction();
      });
    });
    $("imageFillMode").addEventListener("change", function (event) {
      const targets = selectedCanvasObjects();
      const item = targets.find(function (entry) { return entry.type === "image"; }) || targets.reduce(function (image, entry) {
        if (image || entry.type !== "frame") return image;
        return MI4MECore.descendants(state.objects, entry.id).find(function (child) { return child.type === "image"; }) || null;
      }, null);
      if (!item) return;
      captureHistory(); applyImageFillMode(item, event.target.value);
    });
    $("frameBackgroundColor").addEventListener("input", function (event) {
      const frame = selectedCanvasObjects().find(function (item) { return item.type === "frame"; });
      if (!frame) return;
      beginHistoryTransaction(); frame.backgroundColor = event.target.value; updatePreview();
    });
    $("frameBackgroundColor").addEventListener("change", commitHistoryTransaction);
    $("frameBackgroundColor").addEventListener("blur", commitHistoryTransaction);
    ["autoFrameWidth","autoFrameHeight"].forEach(function (fieldId) {
      const key = fieldId === "autoFrameWidth" ? "width" : "height";
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("input", function (event) { updateAutoFrameDimensionInput(key, event.target.value); });
    });
    $("autoFrameRatio").addEventListener("change", function (event) {
      if (event.target.value === "custom") {
        captureHistory(); state.autoFrame.aspectLocked = false; state.autoFrame.aspectRatio = "사용자 설정"; renderAll(); return;
      }
      const ratioParts = event.target.value.split(":").map(Number);
      if (ratioParts.length !== 2 || !ratioParts[0] || !ratioParts[1]) return;
      captureHistory();
      state.autoFrame.aspectRatio = event.target.value;
      state.autoFrame.aspectLocked = true;
      state.autoFrame.lockedRatio = ratioParts[0] / ratioParts[1];
      setAutoFrameSize(state.autoFrame.defaultWidth, Math.round(state.autoFrame.defaultWidth * ratioParts[1] / ratioParts[0]));
      renderAll();
    });
    $("autoFrameAspectLock").addEventListener("click", function () {
      captureHistory();
      if (!state.autoFrame.aspectLocked) state.autoFrame.lockedRatio = state.autoFrame.defaultWidth / Math.max(1, state.autoFrame.defaultHeight);
      state.autoFrame.aspectLocked = !state.autoFrame.aspectLocked;
      renderAll();
    });
    $("autoFrameFitMode").addEventListener("change", function (event) {
      captureHistory(); state.autoFrame.defaultFitMode = event.target.value;
      autoFrameChildren().filter(function (frame) { return frame.sizeMode === "linked" && !MI4MECore.isLocked(state.objects, frame.id); }).forEach(function (frame) {
        MI4MECore.childrenOf(state.objects, frame.id).filter(function (child) { return child.type === "image" && child.autoFit !== false && !MI4MECore.isLocked(state.objects, child.id); }).forEach(function (child) { child.fillMode = state.autoFrame.defaultFitMode; });
      });
      syncLinkedAutoFrames(); renderAll();
    });
    $("frameSizeLinked").addEventListener("change", function (event) {
      const frame = selectedCanvasObjects().find(function (item) { return item.type === "frame"; });
      if (frame) linkAutoFrameChild(frame, event.target.checked);
    });
    $("linkAllAutoFrames").addEventListener("click", function () {
      captureHistory();
      autoFrameChildren().forEach(function (frame) { MI4MECore.setFrameLink(state.objects, state.images, frame.id, AUTO_FRAME_ID, true, state.autoFrame.defaultWidth, state.autoFrame.defaultHeight, state.autoFrame.defaultFitMode); });
      reflowAutoFrames(); renderAll();
    });
    $("rearrangeAutoFrames").addEventListener("click", function () {
      captureHistory(); autoFrameChildren().forEach(function (frame) { frame.layoutManaged = true; });
      reflowAutoFrames(); renderAll();
    });
    $("aspectLock").addEventListener("click", function () { state.locked = !state.locked; renderProperties(); });
    ["widthInput","heightInput"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function (event) {
        beginHistoryTransaction();
        setDimension(fieldId === "widthInput" ? "width" : "height", event.target.value);
        commitHistoryTransaction();
      });
    });
    function bindAdjustment(key, prefix, setter) {
      const slider = $(prefix + key + "Slider");
      const number = $(prefix + key + "Number");
      slider.addEventListener("focus", beginHistoryTransaction);
      slider.addEventListener("pointerdown", beginHistoryTransaction);
      slider.addEventListener("keydown", beginHistoryTransaction);
      slider.addEventListener("input", function (event) { setter(key, event.target.value); });
      slider.addEventListener("change", commitHistoryTransaction);
      slider.addEventListener("blur", commitHistoryTransaction);
      number.addEventListener("focus", beginHistoryTransaction);
      number.addEventListener("change", function (event) {
        beginHistoryTransaction();
        setter(key, event.target.value);
        commitHistoryTransaction();
      });
      number.addEventListener("blur", commitHistoryTransaction);
    }
    ["brightness","contrast","saturation","temperature"].forEach(function (key) {
      bindAdjustment(key, "", setAdjustment);
      bindAdjustment(key, "auto-", setAutoAdjustment);
      bindAdjustment(key, "layer-", setWorkspaceLayerAdjustment);
    });
    $("qualitySlider").addEventListener("input", updateOutputSettings);
    $("formatSelect").addEventListener("change", updateOutputSettings);
    $("autoQualitySlider").addEventListener("input", updateAutoFrameOutputSettings);
    $("autoFormatSelect").addEventListener("change", updateAutoFrameOutputSettings);
    $("layerFormatSelect").addEventListener("focus", beginHistoryTransaction);
    $("layerFormatSelect").addEventListener("change", function () {
      updateWorkspaceLayerOutputSettings();
      commitHistoryTransaction();
    });
    $("layerQualitySlider").addEventListener("focus", beginHistoryTransaction);
    $("layerQualitySlider").addEventListener("pointerdown", beginHistoryTransaction);
    $("layerQualitySlider").addEventListener("keydown", beginHistoryTransaction);
    $("layerQualitySlider").addEventListener("input", updateWorkspaceLayerOutputSettings);
    $("layerQualitySlider").addEventListener("change", commitHistoryTransaction);
    $("layerQualitySlider").addEventListener("blur", commitHistoryTransaction);
    $("resetAdjustmentsButton").addEventListener("click", function () {
      if (state.editMode === "lasso") {
        const adjustment = activeLocalAdjustment(currentImage());
        if (!adjustment) return;
        captureHistory();
        adjustment.settings = { brightness: 0, contrast: 0, saturation: 0, temperature: 0 };
      } else {
        const image = currentImage();
        if (!image) return;
        captureHistory();
        Object.assign(image.settings, MI4MECore.normalizeAdjustments());
        state.objects.filter(function (item) { return item.type === "image" && item.imageId === image.id; })
          .forEach(function (item) { delete item.detachedAdjustments; });
      }
      renderProperties(); updatePreview(); updateStatus("보정값 초기화됨");
    });
    $("undoButton").addEventListener("click", undo);
    $("redoButton").addEventListener("click", redo);
    const nameInput = $("projectName");
    let composingName = false;
    let confirmedName = nameInput.value;
    nameInput.addEventListener("compositionstart", function () { composingName = true; });
    nameInput.addEventListener("compositionend", function () { composingName = false; });
    nameInput.addEventListener("input", function () { updateStatus("프로젝트 이름 변경 중"); });
    nameInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && !composingName && !event.isComposing && event.keyCode !== 229) {
        event.preventDefault(); nameInput.blur();
      }
    });
    nameInput.addEventListener("blur", function () {
      const next = nameInput.value.trim() || "MI4ME 프로젝트";
      nameInput.value = next;
      if (next !== confirmedName) { confirmedName = next; updateStatus("프로젝트 이름 확인됨"); }
      else updateStatus("브라우저에서 작업 중");
    });
    const canvas = $("canvasArea");
    canvas.addEventListener("contextmenu", showContextMenu);
    $("contextMenu").addEventListener("click", function (event) {
      const button = event.target.closest("[data-context-action]");
      if (!button || button.disabled) return;
      $("contextMenu").hidden = true;
      runContextAction(button.dataset.contextAction);
    });
    canvas.addEventListener("dblclick", function (event) {
      if (event.target.closest("[data-object-rotate], .rotation-editor") || Date.now() < suppressRotationDoubleClickUntil) {
        event.preventDefault(); event.stopPropagation(); return;
      }
      const imageNode = event.target.closest(".canvas-image-item[data-object-id]");
      if (!imageNode) return;
      const placement = state.objects.find(function (item) { return item.id === imageNode.dataset.objectId && item.type === "image"; });
      if (!placement) return;
      event.preventDefault();
      enterImageEdit(placement);
    });
    canvas.addEventListener("pointerdown", function (event) {
      if (event.target.closest(".tool-dock, .tool-menu, .context-menu, .rotation-editor")) return;
      const rotationHandle = event.target.closest("[data-object-rotate]");
      if (rotationHandle && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
        const now = Date.now(), id = rotationHandle.dataset.objectId;
        if (lastRotationClick && lastRotationClick.id === id && now - lastRotationClick.time < 350 &&
          Math.hypot(event.clientX - lastRotationClick.x, event.clientY - lastRotationClick.y) < 6) {
          lastRotationClick = null; lastImageClick = null; suppressRotationDoubleClickUntil = now + 500;
          event.preventDefault(); event.stopPropagation(); openRotationEditor(rotationHandle); return;
        }
        lastRotationClick = { id: id, time: now, x: event.clientX, y: event.clientY };
      } else lastRotationClick = null;
      const node = event.target.closest(".canvas-image-item[data-object-id]");
      const plainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey &&
        !event.target.closest("button, [data-image-resize], [data-crop-resize], [data-object-rotate]") && state.activeTool === "select" && state.editMode === "select";
      if (node && plainClick) {
        const now = Date.now();
        if (lastImageClick && lastImageClick.id === node.dataset.objectId && now - lastImageClick.time < 350 &&
          Math.hypot(event.clientX - lastImageClick.x, event.clientY - lastImageClick.y) < 5) {
          lastImageClick = null;
          const placement = state.objects.find(function (item) { return item.id === node.dataset.objectId && item.type === "image"; });
          enterImageEdit(placement);
          return;
        }
        lastImageClick = { id: node.dataset.objectId, time: now, x: event.clientX, y: event.clientY };
      } else lastImageClick = null;
      if (state.imageEditId && plainClick && (!node || node.dataset.objectId !== state.imageEditId)) state.imageEditId = null;
      if (event.button === 0 || event.button === 1) startCanvasGesture(event);
    });
    canvas.addEventListener("keydown", function (event) {
      const handle = event.target.closest("[data-object-rotate]");
      if (handle && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault(); event.stopPropagation(); openRotationEditor(handle);
      }
    });
    canvas.addEventListener("wheel", function (event) {
      event.preventDefault();
      const factor = event.deltaMode === 1 ? 16 : (event.deltaMode === 2 ? window.innerHeight : 1);
      const deltaX = event.deltaX * factor;
      const deltaY = event.deltaY * factor;
      if (event.ctrlKey || event.metaKey) {
        zoomCanvasAt(event.clientX, event.clientY, deltaY || deltaX);
      } else if (event.shiftKey) {
        state.pan.x -= deltaY || deltaX;
        updateCanvasViewport();
      } else {
        state.pan.x -= deltaX;
        state.pan.y -= deltaY;
        updateCanvasViewport();
      }
    }, { passive: false });
    canvas.addEventListener("pointermove", function (event) {
      if (lastImageClick && Math.hypot(event.clientX - lastImageClick.x, event.clientY - lastImageClick.y) >= 5) lastImageClick = null;
      moveCanvasGesture(event);
    });
    canvas.addEventListener("pointerup", finishCanvasGesture);
    canvas.addEventListener("pointercancel", finishCanvasGesture);
    ["dragenter","dragover"].forEach(function (type) {
      canvas.addEventListener(type, function (event) {
        event.preventDefault();
        dragCounter++;
        canvas.classList.add("dragging");
      });
    });
    canvas.addEventListener("dragleave", function (event) {
      if (!canvas.contains(event.relatedTarget)) { dragCounter = 0; canvas.classList.remove("dragging"); }
    });
    canvas.addEventListener("drop", function (event) {
      event.preventDefault(); dragCounter = 0; canvas.classList.remove("dragging");
      if (event.dataTransfer.files.length) {
        const frameNode = event.target.closest(".board-frame[data-object-id]");
        addFiles(event.dataTransfer.files, frameNode ? frameNode.dataset.objectId : null);
      }
    });
    const workspaceRootDrop = $("workspaceRootDrop");
    workspaceRootDrop.addEventListener("dragover", function (event) {
      if (!layerDrag || !MI4MECore.canMoveLayers(state.objects, layerDrag.ids, null, "root", AUTO_FRAME_ID)) return;
      event.preventDefault(); clearLayerIndicators(); clearTimeout(layerHoverTimer); layerHoverId = null;
      layerDrag.drop = { targetId: null, position: "root" }; workspaceRootDrop.classList.add("is-drop-target");
    });
    workspaceRootDrop.addEventListener("dragleave", function (event) {
      if (!workspaceRootDrop.contains(event.relatedTarget)) workspaceRootDrop.classList.remove("is-drop-target");
    });
    workspaceRootDrop.addEventListener("drop", function (event) {
      if (!layerDrag) return;
      event.preventDefault(); event.stopPropagation();
      const ids = layerDrag.ids.slice(); clearLayerDrag(); moveLayerSelection(ids, null, "root");
    });
    document.addEventListener("dragover", function (event) { event.preventDefault(); });
    document.addEventListener("drop", function (event) {
      if (event.target.closest("#canvasArea")) return;
      if (event.dataTransfer && event.dataTransfer.files.length) { event.preventDefault(); addFiles(event.dataTransfer.files); }
    });
    document.addEventListener("paste", handleClipboardPaste);
    document.addEventListener("keydown", function (event) {
      const isMac = /Mac/.test(navigator.platform);
      const mod = isMac ? event.metaKey : event.ctrlKey;
      const activeElement = document.activeElement;
      const typing = ["INPUT","TEXTAREA","SELECT"].includes(activeElement.tagName);
      const textEditing = activeElement.isContentEditable || typing;
      if (event.key === "Escape" && canvasGesture && canvasGesture.type === "rotate-object") {
        event.preventDefault();
        const item = state.objects.find(function (entry) { return entry.id === canvasGesture.objectId; });
        if (item) item.rotation = canvasGesture.originRotation;
        canvasGesture = null; lastRotationClick = null; $("rotationReadout").hidden = true;
        $("canvasArea").classList.remove("is-rotating"); commitHistoryTransaction(); renderAll(); return;
      }
      if (!mod && !event.altKey && !textEditing && (event.key === "[" || event.key === "]")) {
        event.preventDefault(); moveSelectionZ(event.key === "[" ? "back" : "front"); return;
      }
      if (event.key === "Escape" && $("contextMenu")) { $("contextMenu").hidden = true; }
      if (event.key === "Escape" && state.imageEditId && state.editMode === "select") {
        event.preventDefault();
        if (canvasGesture) { canvasGesture = null; commitHistoryTransaction(); }
        exitImageEdit();
        return;
      }
      if (event.key === "Escape" && state.editMode === "crop") {
        event.preventDefault();
        if (canvasGesture && (canvasGesture.type === "crop-move" || canvasGesture.type === "crop-resize")) canvasGesture = null;
        exitCropMode();
        return;
      }
      if (event.key === "Escape" && state.editMode === "lasso") {
        event.preventDefault();
        exitLassoMode();
        return;
      }
      if (event.code === "Space" && !typing) { event.preventDefault(); state.spaceDown = true; $("canvasArea").classList.add("tool-pan"); }
      if (mod && !textEditing && event.key.toLowerCase() === "a") {
        event.preventDefault();
        state.selectedObjectIds = state.objects.filter(function (item) {
          const parent = MI4MECore.parentId(item);
          return item.type !== "auto-frame" && (!parent || parent === AUTO_FRAME_ID) && MI4MECore.canInteract(state.objects, item.id);
        }).map(function (item) { return item.id; });
        state.selectedIds = selectedImageIdsForObjects(state.selectedObjectIds);
        if (!state.selectedObjectIds.length) state.selectedIds = state.images.filter(function (image) { return canEditImage(image.id); }).map(function (image) { return image.id; });
        state.activeId = state.selectedIds[0] || null;
        renderAll(); return;
      }
      if (mod && !textEditing && event.key.toLowerCase() === "z") {
        event.preventDefault();
        commitHistoryTransaction();
        if (event.shiftKey) redo(); else undo();
      }
      if (mod && !textEditing && event.key.toLowerCase() === "y") {
        event.preventDefault();
        commitHistoryTransaction();
        redo();
        return;
      }
      if (mod && !textEditing && event.key.toLowerCase() === "c") { if (state.selectedObjectIds.length) { event.preventDefault(); copySelection(); } return; }
      if (mod && !textEditing && event.key.toLowerCase() === "x") { if (state.selectedObjectIds.length) { event.preventDefault(); copySelection(); deleteSelectedCanvasObjects(); } return; }
      if (mod && !textEditing && event.key.toLowerCase() === "v") return;
      if (mod && !textEditing && event.key.toLowerCase() === "d") { if (state.selectedObjectIds.length) { event.preventDefault(); captureHistory(); cloneSceneSelection(state.selectedObjectIds, 24); } return; }
      if (mod && !textEditing && event.key.toLowerCase() === "g") {
        event.preventDefault();
        if (event.altKey) frameSelection(); else if (event.shiftKey) ungroupSelectedObjects(); else groupSelectedObjects();
        return;
      }
      if (!mod && !textEditing && !event.repeat) {
        const key = event.key.toLowerCase();
        const keyTools = { v:"select", q:"lasso", l:"lasso", f:"frame", k:"scale", r:"rect", p:"pen", t:"text", h:"hand" };
        if (key === "v" && state.editMode === "lasso") { event.preventDefault(); exitLassoMode(); return; }
        if (keyTools[key]) { setActiveTool(keyTools[key]); return; }
        if (event.shiftKey && key === "l") { setActiveTool("arrow"); return; }
        if (key === "o") { setActiveTool("ellipse"); return; }
        if (event.shiftKey && key === "0") { event.preventDefault(); setCanvasZoom(1); return; }
        if (event.shiftKey && key === "1") { event.preventDefault(); fitCanvasToContent(); return; }
        if (event.shiftKey && key === "2") { event.preventDefault(); zoomToSelection(); return; }
        if ((event.key === "Enter" || event.key === "Return") && state.selectedObjectIds.length) {
          const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds);
          if (event.shiftKey) {
            const parents = selected.map(function (item) { return MI4MECore.ancestors(state.objects, item.id)[0]; }).filter(Boolean);
            if (parents.length) setCanvasSelection(parents.map(function (item) { return item.id; }), false);
          } else {
            const children = selected.flatMap(function (item) { return MI4MECore.childrenOf(state.objects, item.id); });
            if (children.length) setCanvasSelection(children.map(function (item) { return item.id; }), false);
          }
          event.preventDefault(); return;
        }
        if (event.key === "Tab" && state.selectedObjectIds.length) {
          const selected = MI4MECore.selectionRoots(state.objects, state.selectedObjectIds)[0];
          const siblings = state.objects.filter(function (item) { return MI4MECore.parentId(item) === MI4MECore.parentId(selected); });
          const index = siblings.findIndex(function (item) { return item.id === selected.id; });
          const next = siblings[(index + (event.shiftKey ? siblings.length - 1 : 1)) % siblings.length];
          if (next) { event.preventDefault(); setCanvasSelection([next.id], false); }
          return;
        }
      }
      if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key) && !typing && state.selectedObjectIds.length) {
        event.preventDefault(); beginHistoryTransaction();
        const distance = event.shiftKey ? 10 : 1;
        const vector = { x: event.key === "ArrowLeft" ? -distance : (event.key === "ArrowRight" ? distance : 0), y: event.key === "ArrowUp" ? -distance : (event.key === "ArrowDown" ? distance : 0) };
        MI4MECore.selectionRoots(state.objects, state.selectedObjectIds).filter(function (item) { return !MI4MECore.isLogicalLayer(item); }).forEach(function (item) {
          const delta = MI4MECore.worldVectorToLocal(state.objects, MI4MECore.parentId(item), vector);
          item.x += delta.x; item.y += delta.y;
        });
        renderAll(); return;
      }
      if ((event.key === "Delete" || event.key === "Backspace") && !typing) {
        if (state.selectedObjectIds.length) deleteSelectedCanvasObjects();
        else if (state.selectedIds.length) removeImages(state.selectedIds.slice());
      }
    });
    document.addEventListener("keyup", function (event) {
      if (event.code === "Space") { state.spaceDown = false; $("canvasArea").classList.remove("tool-pan"); }
      if (event.key.indexOf("Arrow") === 0) commitHistoryTransaction();
      if (event.key === "Escape" && $("contextMenu")) $("contextMenu").hidden = true;
    });
  }

  ensureAutoFrameNode();
  state.objects.push(MI4MECore.normalizeObject({ id: id(), type: "workspace-layer", name: "LAYER" }));
  state.selectedObjectIds = [AUTO_FRAME_ID];
  initializePreferences();
  applyTheme();
  renderToolbarState();
  wireEvents();
  syncWatermarkPanel();
  setExportMode(state.exportMode);
  setPackaging(state.packaging);
  setActiveTool("select");
  renderAll();
  fitCanvasToContent();
  updateOutputSettings();
})();
