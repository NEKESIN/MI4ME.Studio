(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MI4MECore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const identity = function () { return [1, 0, 0, 1, 0, 0]; };
  const finite = function (value, fallback) { const number = Number(value); return Number.isFinite(number) ? number : fallback; };
  const adjustmentKeys = ["brightness", "contrast", "saturation", "temperature"];
  function parseRotationAngle(value) {
    const text = String(value).trim();
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
    const angle = Number(text);
    return Number.isFinite(angle) && Math.abs(angle) <= Number.MAX_SAFE_INTEGER ? (angle || 0) : null;
  }
  function rotationDelta(previous, next) {
    let delta = next - previous;
    if (delta > 180) delta -= 360;
    else if (delta < -180) delta += 360;
    return delta;
  }
  const watermarkFonts = ["Arial", "Georgia", "Verdana", "Times New Roman", "sans-serif", "serif", "monospace"];
  const normalizedWatermarks = new WeakSet(), validWatermarkLogos = new WeakSet();
  const factoryLogo = Object.freeze({ assetId: "factory-marble", name: "대리석 이미지.jpg", width: 3456, height: 5184 });
  function validLogoDataUrl(value) { return /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=\s]+$/i.test(value || ""); }
  function watermarkLogoSource(logo) {
    return logo && ((validWatermarkLogos.has(logo) && logo.dataUrl || validLogoDataUrl(logo.dataUrl)) ? logo.dataUrl : (logo.assetId === factoryLogo.assetId ? "./assets/default-watermark.jpg" : null));
  }
  function normalizeWatermark(value) {
    const v = value || {};
    const percent = function (n, fallback, min, max) {
      return n !== null && n !== undefined && n !== "" && Number.isFinite(Number(n)) ? Math.max(min, Math.min(max, Number(n))) : fallback;
    };
    let logo = v.logo && validWatermarkLogos.has(v.logo) ? v.logo : null;
    if (!logo && v.logo && v.logo.assetId === factoryLogo.assetId) logo = factoryLogo;
    if (!logo && v.logo && validLogoDataUrl(v.logo.dataUrl) &&
      Number.isFinite(Number(v.logo.width)) && Number(v.logo.width) > 0 && Number.isFinite(Number(v.logo.height)) && Number(v.logo.height) > 0) {
      logo = { dataUrl: v.logo.dataUrl, width: Number(v.logo.width), height: Number(v.logo.height), name: String(v.logo.name || "Logo") };
      if (/^custom-[a-z0-9-]+$/i.test(v.logo.assetId || "")) logo.assetId = v.logo.assetId;
      validWatermarkLogos.add(logo);
    }
    if (!logo && v.logo && /^custom-[a-z0-9-]+$/i.test(v.logo.assetId || "") &&
      Number(v.logo.width) > 0 && Number(v.logo.height) > 0 && Number.isFinite(Number(v.logo.width)) && Number.isFinite(Number(v.logo.height))) {
      logo = { assetId: v.logo.assetId, width: Number(v.logo.width), height: Number(v.logo.height), name: String(v.logo.name || "Logo") };
      validWatermarkLogos.add(logo);
    }
    const settings = { enabled: v.enabled === true, type: v.type === "image" ? "image" : "text", text: String(v.text || ""),
      fontFamily: watermarkFonts.includes(v.fontFamily) ? v.fontFamily : "Arial", fontWeight: ["400","500","600","700"].includes(String(v.fontWeight)) ? String(v.fontWeight) : "400",
      color: /^#[0-9a-f]{6}$/i.test(v.color || "") ? v.color : "#ffffff", logo: logo,
      textSize: percent(v.textSize, 2, 0.1, 100), logoSize: percent(v.logoSize, 5, 0.1, 100),
      opacity: percent(v.opacity, 50, 0, 100), margin: percent(v.margin, 2, 0, 49),
      position: Math.round(percent(v.position, 8, 0, 8)) };
    normalizedWatermarks.add(settings);
    return settings;
  }
  function watermarkConfigured(settings) {
    return settings.type === "image" ? !!watermarkLogoSource(settings.logo) : !!settings.text.trim();
  }
  function watermarkFont(settings, size) {
    const family = settings.fontFamily === "Times New Roman" ? '"Times New Roman"' : settings.fontFamily;
    return settings.fontWeight + " " + size + "px " + family;
  }
  // The same output-space layout is used by the workspace overlay and the export canvas.
  function watermarkLayout(settings, width, height, measureText) {
    const s = settings && normalizedWatermarks.has(settings) ? settings : normalizeWatermark(settings);
    if (!s.enabled || !watermarkConfigured(s) || !(width > 0 && height > 0)) return null;
    const short = Math.min(width, height), margin = short * s.margin / 100;
    const availableWidth = Math.max(0, width - 2 * margin), availableHeight = Math.max(0, height - 2 * margin);
    let w, h, size, ascent = 0;
    if (s.type === "image") {
      w = short * s.logoSize / 100; h = w * s.logo.height / s.logo.width;
    } else {
      size = short * s.textSize / 100;
      const metrics = measureText ? measureText(s.text, watermarkFont(s, size), size) : null;
      w = metrics && metrics.width > 0 ? metrics.width : Math.max(1, s.text.length * size * 0.6);
      ascent = metrics && metrics.ascent > 0 ? metrics.ascent : size * 0.8;
      const descent = metrics && metrics.descent >= 0 ? metrics.descent : size * 0.2;
      h = ascent + descent;
    }
    const scale = Math.min(1, availableWidth / w, availableHeight / h);
    if (!(scale > 0)) return null;
    w *= scale; h *= scale; if (size) size *= scale; ascent *= scale;
    const col = s.position % 3, row = Math.floor(s.position / 3);
    const x = col === 0 ? margin : col === 1 ? (width - w) / 2 : width - margin - w;
    const y = row === 0 ? margin : row === 1 ? (height - h) / 2 : height - margin - h;
    return { type: s.type, x: x, y: y, width: w, height: h, fontSize: size, baseline: y + ascent,
      font: size ? watermarkFont(s, size) : null, color: s.color, opacity: s.opacity / 100,
      text: s.text, logo: s.logo, fontFamily: s.fontFamily, fontWeight: s.fontWeight };
  }
  function workspaceWatermarkTarget(objects, item) {
    if (!item || (item.type !== "frame" && item.type !== "image")) return false;
    return !ancestors(objects, item.id).some(function (parent) { return parent.type === "frame"; });
  }
  function normalizeAdjustments(values) {
    const result = {};
    adjustmentKeys.forEach(function (key) {
      result[key] = Math.round(Math.max(-100, Math.min(100, finite((values || {})[key], 0))) * 10) / 10;
    });
    return result;
  }
  function normalizeLayerOutput(output) {
    const value = output && typeof output === "object" ? output : {};
    const quality = finite(value.quality, 0.9);
    return {
      format: ["image/png", "image/jpeg", "image/webp"].includes(value.format) ? value.format : "image/png",
      quality: Math.max(0.1, Math.min(1, quality))
    };
  }
  function adjustmentLevels(shared, individual) {
    const levels = Array.isArray(shared) ? shared : [shared];
    return levels.concat([individual]).map(normalizeAdjustments).filter(function (level) {
      return adjustmentKeys.some(function (key) { return level[key] !== 0; });
    });
  }
  function snapAxes(xValues, yValues, boxes, tolerance) {
    function nearest(values, targets) {
      let best = null;
      values.forEach(function (value) {
        targets.forEach(function (target) {
          const delta = target - value;
          if (Math.abs(delta) <= tolerance && (!best || Math.abs(delta) < Math.abs(best.delta))) best = { delta: delta, coordinate: target };
        });
      });
      return best;
    }
    const xs = [], ys = [];
    boxes.forEach(function (box) {
      xs.push(box.left, (box.left + box.right) / 2, box.right);
      ys.push(box.top, (box.top + box.bottom) / 2, box.bottom);
    });
    return { x: nearest(xValues, xs), y: nearest(yValues, ys) };
  }

  function parentId(object) {
    return object ? (object.parentId || object.parentFrameId || null) : null;
  }

  function isLogicalLayer(item) {
    return !!item && (item.type === "auto-frame" || item.type === "workspace-layer");
  }
  function nextLayerName(objects, type, base, numbered) {
    const names = new Set((objects || []).filter(function (item) { return item.type === type; })
      .map(function (item) { return String(item.name || "").trim().toLowerCase(); }));
    if (!numbered && !names.has(base.toLowerCase())) return base;
    let suffix = 1;
    while (names.has(base.toLowerCase() + " " + suffix)) suffix++;
    return base + " " + suffix;
  }
  function nextWorkspaceLayerName(objects) { return nextLayerName(objects, "workspace-layer", "Layer", true); }
  function nextFrameName(objects) { return nextLayerName(objects, "frame", "Frame"); }

  function normalizeObject(object) {
    const item = Object.assign({}, object);
    if (item.type === "workspace-layer") {
      return { id: item.id, type: item.type, name: String(item.name || "Layer"), parentId: null,
        visible: item.visible !== false, locked: item.locked === true,
        sharedAdjustments: normalizeAdjustments(item.sharedAdjustments), output: normalizeLayerOutput(item.output) };
    }
    item.width = Math.max(1, finite(item.width, 1));
    item.height = Math.max(1, finite(item.height, 1));
    item.x = finite(item.x, 0);
    item.y = finite(item.y, 0);
    item.parentId = parentId(item);
    item.rotation = finite(item.rotation, 0);
    item.opacity = Math.max(0, Math.min(1, finite(item.opacity, 1)));
    item.visible = item.visible !== false;
    item.locked = item.locked === true;
    item.clipContent = item.type === "frame";
    item.fillMode = item.fillMode || (item.type === "image" ? (item.parentId ? "cover" : "original") : undefined);
    item.flipX = item.flipX === true;
    item.flipY = item.flipY === true;
    item.constraints = Object.assign({ horizontal: "left", vertical: "top" }, item.constraints || {});
    return item;
  }

  function normalizeScene(objects) {
    const items = (objects || []).map(normalizeObject);
    const byId = new Map(items.map(function (item) { return [item.id, item]; }));
    items.forEach(function (item) {
      const parent = item.parentId && byId.get(item.parentId);
      if (!parent || parent.id === item.id) item.parentId = null;
      if (item.parentId && parent.type === "frame") item.parentFrameId = parent.id;
      else delete item.parentFrameId;
    });
    items.forEach(function (item) {
      const seen = new Set([item.id]);
      let current = item;
      while (current && current.parentId) {
        if (seen.has(current.parentId)) {
          item.parentId = null;
          delete item.parentFrameId;
          break;
        }
        seen.add(current.parentId);
        current = byId.get(current.parentId);
      }
    });
    return items;
  }

  function setParent(item, nextParentId, objects) {
    item.parentId = nextParentId || null;
    const parent = nextParentId && objects ? objects.find(function (entry) { return entry.id === nextParentId; }) : null;
    if (parent && parent.type === "frame") item.parentFrameId = parent.id;
    else delete item.parentFrameId;
    return item;
  }

  function childrenOf(objects, id) {
    return (objects || []).filter(function (item) { return parentId(item) === id; });
  }

  function roots(objects) {
    const ids = new Set((objects || []).map(function (item) { return item.id; }));
    return (objects || []).filter(function (item) { return !parentId(item) || !ids.has(parentId(item)); });
  }

  function ancestors(objects, id) {
    const byId = new Map((objects || []).map(function (item) { return [item.id, item]; }));
    const result = [];
    let item = byId.get(id);
    const seen = new Set();
    while (item && parentId(item) && !seen.has(parentId(item))) {
      seen.add(parentId(item));
      item = byId.get(parentId(item));
      if (item) result.push(item);
    }
    return result;
  }

  function descendants(objects, id) {
    const result = [];
    const seen = new Set([id]);
    const queue = childrenOf(objects, id).slice();
    while (queue.length) {
      const item = queue.shift();
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      result.push(item);
      queue.push.apply(queue, childrenOf(objects, item.id));
    }
    return result;
  }

  function selectionRoots(objects, selectedIds) {
    const selected = new Set(selectedIds || []);
    return (objects || []).filter(function (item) {
      if (!selected.has(item.id)) return false;
      return !ancestors(objects, item.id).some(function (ancestor) { return selected.has(ancestor.id); });
    });
  }
  function deletionIds(objects, selectedIds, autoId) {
    const result = new Set();
    selectionRoots(objects, selectedIds).forEach(function (item) {
      if (item.id === autoId || !canInteract(objects, item.id)) return;
      result.add(item.id);
      descendants(objects, item.id).forEach(function (child) { result.add(child.id); });
    });
    return result;
  }

  // Sibling arrays are stored back to front, as in the canvas painter's order.
  function frontToBack(objects, parent) {
    return childrenOf(objects, parent).slice().reverse();
  }
  function canMoveLayers(objects, ids, targetId, position, autoId) {
    const roots = selectionRoots(objects, ids);
    if (!roots.length || roots.some(function (item) { return item.id === autoId || !canInteract(objects, item.id); })) return false;
    const target = targetId && objects.find(function (item) { return item.id === targetId; });
    if (position === "root") return true;
    if (!target || roots.some(function (item) { return item.id === target.id || ancestors(objects, target.id).some(function (p) { return p.id === item.id; }); })) return false;
    if (!canInteract(objects, target.id)) return false;
    if (roots.some(function (item) { return item.type === "workspace-layer"; }) &&
      (position === "inside" || parentId(target) || target.id === autoId)) return false;
    if (position === "inside") return isLogicalLayer(target) || target.type === "frame" || target.type === "group";
    return (position === "above" || position === "below") && target.id !== autoId;
  }
  function moveLayers(objects, ids, targetId, position, autoId) {
    if (!canMoveLayers(objects, ids, targetId, position, autoId)) return false;
    const roots = selectionRoots(objects, ids);
    const target = objects.find(function (item) { return item.id === targetId; });
    const nextParentId = position === "root" ? null : position === "inside" ? target.id : parentId(target);
    const nextParent = nextParentId && objects.find(function (item) { return item.id === nextParentId; });
    const parentMatrix = nextParent ? worldMatrix(objects, nextParent.id) : identity();
    const inverse = invert(parentMatrix);
    const parentAngle = Math.atan2(parentMatrix[1], parentMatrix[0]) * 180 / Math.PI;
    const transforms = roots.map(function (item) {
      const matrix = worldMatrix(objects, item.id);
      const origin = transformPoint(inverse, transformPoint(matrix, { x: 0, y: 0 }));
      const rotation = Math.atan2(matrix[1], matrix[0]) * 180 / Math.PI - parentAngle;
      return { item: item, origin: origin, rotation: rotation, changed: parentId(item) !== nextParentId };
    });
    const rootIds = new Set(roots.map(function (item) { return item.id; }));
    const remaining = objects.filter(function (item) { return !rootIds.has(item.id); });
    let index;
    if (position === "above" || position === "below") {
      index = remaining.findIndex(function (item) { return item.id === targetId; }) + (position === "above" ? 1 : 0);
    } else {
      let last = -1;
      remaining.forEach(function (item, i) { if (parentId(item) === nextParentId && item.id !== autoId) last = i; });
      index = last < 0 ? remaining.length : last + 1;
    }
    transforms.forEach(function (entry) {
      const item = entry.item;
      if (parentId(item) === nextParentId) return;
      if (item.type === "workspace-layer") return;
      const radians = entry.rotation * Math.PI / 180;
      item.x = entry.origin.x - item.width / 2 + Math.cos(radians) * item.width / 2 - Math.sin(radians) * item.height / 2;
      item.y = entry.origin.y - item.height / 2 + Math.sin(radians) * item.width / 2 + Math.cos(radians) * item.height / 2;
      item.rotation = entry.rotation;
      setParent(item, nextParentId, objects);
      if (item.type === "frame") { item.sizeMode = "independent"; item.layoutManaged = false; }
      if (item.type === "image") item.autoFit = false;
    });
    remaining.splice.apply(remaining, [Math.max(0, index), 0].concat(roots));
    const changed = remaining.some(function (item, i) { return item !== objects[i]; }) || transforms.some(function (entry) { return entry.changed; });
    // A parent change can leave the array order unchanged.
    objects.splice.apply(objects, [0, objects.length].concat(remaining));
    return changed;
  }
  function stackLayers(objects, ids, direction, autoId) {
    const roots = selectionRoots(objects, ids).filter(function (item) { return item.id !== autoId && canInteract(objects, item.id); });
    if (!roots.length) return false;
    const selected = new Set(roots.map(function (item) { return item.id; }));
    const parents = new Set(roots.map(parentId));
    let changed = false;
    parents.forEach(function (parent) {
      const siblings = childrenOf(objects, parent).filter(function (item) { return item.id !== autoId; });
      const picked = siblings.filter(function (item) { return selected.has(item.id); });
      const rest = siblings.filter(function (item) { return !selected.has(item.id); });
      const ordered = direction === "front" ? rest.concat(picked) : picked.concat(rest);
      if (ordered.some(function (item, i) { return item !== siblings[i]; })) changed = true;
      const siblingIds = new Set(siblings.map(function (item) { return item.id; }));
      let cursor = 0;
      for (let i = 0; i < objects.length; i++) if (siblingIds.has(objects[i].id)) objects[i] = ordered[cursor++];
    });
    return changed;
  }
  function isVisible(objects, item) {
    return !!item && item.visible !== false && ancestors(objects, item.id).every(function (parent) { return parent.visible !== false; });
  }
  // Bounds are expressed in the image's coordinate system at the start of a drag.
  function resizeImageBounds(width, height, handle, dx, dy, ratio, limits) {
    const west = handle.includes("w"), east = handle.includes("e");
    const north = handle.includes("n"), south = handle.includes("s");
    const horizontal = west || east, vertical = north || south;
    const box = limits || { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity };
    const clamp = function (value, min, max) { return Math.max(min, Math.min(max, value)); };
    const maxWidth = west ? width - box.left : east ? box.right : 2 * Math.min(width / 2 - box.left, box.right - width / 2);
    const maxHeight = north ? height - box.top : south ? box.bottom : 2 * Math.min(height / 2 - box.top, box.bottom - height / 2);
    const minWidth = Math.min(24, width, maxWidth), minHeight = Math.min(24, height, maxHeight);
    let nextWidth = horizontal ? width + (west ? -dx : dx) : width;
    let nextHeight = vertical ? height + (north ? -dy : dy) : height;
    if (ratio > 0 && Number.isFinite(ratio)) {
      if (!horizontal || (vertical && Math.abs(nextHeight - height) * ratio > Math.abs(nextWidth - width))) nextWidth = nextHeight * ratio;
      nextWidth = clamp(nextWidth, Math.min(Math.max(minWidth, minHeight * ratio), maxWidth, maxHeight * ratio), Math.min(maxWidth, maxHeight * ratio));
      nextHeight = nextWidth / ratio;
    } else {
      nextWidth = horizontal ? clamp(nextWidth, minWidth, maxWidth) : width;
      nextHeight = vertical ? clamp(nextHeight, minHeight, maxHeight) : height;
    }
    return {
      x: west ? width - nextWidth : east ? 0 : (width - nextWidth) / 2,
      y: north ? height - nextHeight : south ? 0 : (height - nextHeight) / 2,
      width: nextWidth, height: nextHeight
    };
  }
  function applyImageBounds(item, origin, bounds) {
    const center = transformPoint(localMatrix(origin), { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 });
    item.x = center.x - bounds.width / 2;
    item.y = center.y - bounds.height / 2;
    item.width = bounds.width;
    item.height = bounds.height;
  }
  function imageCropRect(item, image) {
    if (item.cropRect) return Object.assign({}, item.cropRect);
    const fit = item.fillMode || (parentId(item) ? "cover" : "original");
    const iw = Math.max(1, image.width), ih = Math.max(1, image.height);
    if (fit !== "cover" && fit !== "contain" && fit !== "original") return { x: 0, y: 0, width: 1, height: 1 };
    const scale = fit === "original" ? 1 : (fit === "contain" ? Math.min : Math.max)(item.width / iw, item.height / ih);
    const width = item.width / (iw * scale), height = item.height / (ih * scale);
    return { x: (1 - width) / 2, y: (1 - height) / 2, width: width, height: height };
  }
  function cropImageBounds(crop, width, height, bounds, flipX, flipY) {
    const x = flipX ? width - bounds.x - bounds.width : bounds.x;
    const y = flipY ? height - bounds.y - bounds.height : bounds.y;
    return { x: crop.x + x * crop.width / width, y: crop.y + y * crop.height / height,
      width: bounds.width * crop.width / width, height: bounds.height * crop.height / height };
  }
  function imageCropLimits(crop, width, height, flipX, flipY) {
    const unitX = width / crop.width, unitY = height / crop.height;
    const left = (flipX ? 1 - crop.x - crop.width : crop.x) * unitX;
    const top = (flipY ? 1 - crop.y - crop.height : crop.y) * unitY;
    return { left: Math.min(0, -left), top: Math.min(0, -top),
      right: Math.max(width, width + (flipX ? crop.x : 1 - crop.x - crop.width) * unitX),
      bottom: Math.max(height, height + (flipY ? crop.y : 1 - crop.y - crop.height) * unitY) };
  }
  function imageIntersectsFrames(objects, image) {
    const cache = new Map();
    const matrix = worldMatrix(objects, image.id, cache);
    let polygon = [{ x: 0, y: 0 }, { x: image.width, y: 0 }, { x: image.width, y: image.height }, { x: 0, y: image.height }]
      .map(function (point) { return transformPoint(matrix, point); });
    const frames = ancestors(objects, image.id).filter(function (item) { return item.type === "frame"; });
    frames.forEach(function (frame) {
      if (!polygon.length) return;
      const world = worldMatrix(objects, frame.id, cache), inverse = invert(world);
      let points = polygon.map(function (point) { return transformPoint(inverse, point); });
      [["x", 0, 1], ["x", frame.width, -1], ["y", 0, 1], ["y", frame.height, -1]].forEach(function (edge) {
        const input = points; points = [];
        if (!input.length) return;
        let previous = input[input.length - 1];
        input.forEach(function (current) {
          const a = (previous[edge[0]] - edge[1]) * edge[2], b = (current[edge[0]] - edge[1]) * edge[2];
          if ((a >= 0) !== (b >= 0)) {
            const t = a / (a - b);
            points.push({ x: previous.x + t * (current.x - previous.x), y: previous.y + t * (current.y - previous.y) });
          }
          if (b >= 0) points.push(current);
          previous = current;
        });
      });
      polygon = points.map(function (point) { return transformPoint(world, point); });
    });
    if (polygon.length < 3) return false;
    const area = polygon.reduce(function (sum, point, index) {
      const next = polygon[(index + 1) % polygon.length];
      return sum + point.x * next.y - next.x * point.y;
    }, 0);
    return Math.abs(area) > 0.000001;
  }
  function exportTargets(objects, selectedIds, mode, autoId) {
    const result = [], seen = new Set();
    const byId = new Map(objects.map(function (item) { return [item.id, item]; }));
    function hasImage(frame) {
      return descendants(objects, frame.id).some(function (child) {
        return child.type === "image" && isVisible(objects, child) && imageIntersectsFrames(objects, child);
      });
    }
    function add(item) {
      if (!seen.has(item.id)) { seen.add(item.id); result.push(item); }
    }
    function eligible(item) {
      return isVisible(objects, item) && (item.type === "image" || (item.type === "frame" && hasImage(item)));
    }
    function visit(item, insideFrame) {
      if (!isVisible(objects, item)) return;
      if (item.type === "frame") {
        if (eligible(item)) add(item);
        // All includes nested frames as their own compositions. Layer export treats a selected frame as one unit.
        if (mode === "all") frontToBack(objects, item.id).forEach(function (child) { visit(child, true); });
      } else if (isLogicalLayer(item) || item.type === "group") {
        frontToBack(objects, item.id).forEach(function (child) { visit(child, insideFrame); });
      } else if (!insideFrame && eligible(item)) add(item);
    }
    if (mode === "all") rootsOfExport(objects, autoId).forEach(function (item) { visit(item, false); });
    else if (mode === "selection") (selectedIds || []).forEach(function (id) {
      const item = byId.get(id); if (item && eligible(item)) add(item);
    });
    else selectionRoots(objects, selectedIds).forEach(function (item) { visit(item, false); });
    return result;
  }
  function previewTargets(objects, selectedIds, autoId) {
    const selected = new Set(selectedIds || []), result = [], seen = new Set();
    objects.filter(function (item) { return selected.has(item.id); }).forEach(function (item) {
      const mode = isLogicalLayer(item) || item.type === "group" ? "layers" : "selection";
      exportTargets(objects, [item.id], mode, autoId).forEach(function (target) {
        if (!seen.has(target.id)) { seen.add(target.id); result.push(target); }
      });
    });
    return result;
  }
  function rootsOfExport(objects, autoId) {
    const top = roots(objects);
    return top.filter(function (item) { return item.id === autoId; }).concat(top.filter(function (item) { return item.id !== autoId; }).reverse());
  }

  function canInteract(objects, id) {
    const byId = new Map((objects || []).map(function (item) { return [item.id, item]; }));
    let item = byId.get(id);
    const seen = new Set();
    while (item && !seen.has(item.id)) {
      if (item.visible === false || item.locked) return false;
      seen.add(item.id);
      item = byId.get(parentId(item));
    }
    return true;
  }
  function isLocked(objects, id) {
    const item = (objects || []).find(function (entry) { return entry.id === id; });
    return !!item && (item.locked === true || ancestors(objects, id).some(function (parent) { return parent.locked === true; }));
  }

  function multiply(a, b) {
    return [
      a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
      a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
      a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]
    ];
  }

  function localMatrix(item) {
    const angle = finite(item.rotation, 0) * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const rotate = [cos, sin, -sin, cos, 0, 0];
    const center = [1, 0, 0, 1, item.x + item.width / 2, item.y + item.height / 2];
    const back = [1, 0, 0, 1, -item.width / 2, -item.height / 2];
    return multiply(multiply(center, rotate), back);
  }

  function worldMatrix(objects, id, cache) {
    const memo = cache || new Map();
    if (memo.has(id)) return memo.get(id);
    const item = (objects || []).find(function (entry) { return entry.id === id; });
    if (!item) return identity();
    const parent = parentId(item);
    const local = isLogicalLayer(item) ? identity() : localMatrix(item);
    const result = parent ? multiply(worldMatrix(objects, parent, memo), local) : local;
    memo.set(id, result);
    return result;
  }

  function transformPoint(matrix, point) {
    return { x: matrix[0] * point.x + matrix[2] * point.y + matrix[4], y: matrix[1] * point.x + matrix[3] * point.y + matrix[5] };
  }

  function invert(matrix) {
    const determinant = matrix[0] * matrix[3] - matrix[1] * matrix[2];
    if (!determinant) return identity();
    return [matrix[3] / determinant, -matrix[1] / determinant, -matrix[2] / determinant, matrix[0] / determinant,
      (matrix[2] * matrix[5] - matrix[3] * matrix[4]) / determinant,
      (matrix[1] * matrix[4] - matrix[0] * matrix[5]) / determinant];
  }

  function worldVectorToLocal(objects, parentObjectId, vector) {
    if (!parentObjectId) return { x: vector.x, y: vector.y };
    const inverse = invert(worldMatrix(objects, parentObjectId));
    return { x: inverse[0] * vector.x + inverse[2] * vector.y, y: inverse[1] * vector.x + inverse[3] * vector.y };
  }

  function worldBounds(objects, item) {
    const matrix = worldMatrix(objects, item.id);
    const corners = [
      transformPoint(matrix, { x: 0, y: 0 }), transformPoint(matrix, { x: item.width, y: 0 }),
      transformPoint(matrix, { x: item.width, y: item.height }), transformPoint(matrix, { x: 0, y: item.height })
    ];
    return {
      left: Math.min.apply(null, corners.map(function (point) { return point.x; })),
      top: Math.min.apply(null, corners.map(function (point) { return point.y; })),
      right: Math.max.apply(null, corners.map(function (point) { return point.x; })),
      bottom: Math.max.apply(null, corners.map(function (point) { return point.y; }))
    };
  }

  function fitImageToFrame(frame, child, image, previousWidth, previousHeight, defaultFitMode) {
    if (!frame || !child || !image || !image.width || !image.height) return;
    const automatic = child.autoFit !== false;
    const focal = automatic ? { x: 0.5, y: 0.5 } : (child.focalPoint || {
      x: Math.max(0, Math.min(1, (previousWidth / 2 - child.x) / Math.max(1, child.width))),
      y: Math.max(0, Math.min(1, (previousHeight / 2 - child.y) / Math.max(1, child.height)))
    });
    const fitMode = child.fillMode || defaultFitMode || "cover";
    const scale = fitMode === "contain"
      ? Math.min(frame.width / image.width, frame.height / image.height)
      : Math.max(frame.width / image.width, frame.height / image.height);
    child.width = image.width * scale;
    child.height = image.height * scale;
    child.x = frame.width / 2 - focal.x * child.width;
    child.y = frame.height / 2 - focal.y * child.height;
    child.pixelScale = scale;
    child.focalPoint = { x: focal.x, y: focal.y };
    child.fillMode = fitMode;
    child.autoFit = automatic;
    image.settings = Object.assign({}, image.settings, { width: frame.width, height: frame.height });
  }

  function resizeLinkedFrames(objects, images, autoFrameId, width, height, defaultFitMode) {
    const nextWidth = Math.max(1, finite(width, 1));
    const nextHeight = Math.max(1, finite(height, 1));
    const frames = descendants(objects, autoFrameId).filter(function (item) {
      return item.type === "frame" && item.sizeMode === "linked" && !isLocked(objects, item.id);
    });
    frames.forEach(function (frame) {
      const previousWidth = frame.width, previousHeight = frame.height;
      frame.width = nextWidth;
      frame.height = nextHeight;
      frame.aspectRatio = nextWidth / nextHeight;
      childrenOf(objects, frame.id).filter(function (child) { return child.type === "image" && !isLocked(objects, child.id); }).forEach(function (child) {
        const image = (images || []).find(function (entry) { return entry.id === child.imageId; });
        fitImageToFrame(frame, child, image, previousWidth, previousHeight, defaultFitMode);
      });
    });
    return frames;
  }

  function setFrameLink(objects, images, frameId, autoFrameId, linked, width, height, defaultFitMode) {
    const frame = (objects || []).find(function (item) { return item.id === frameId && item.type === "frame"; });
    if (!frame || isLocked(objects, frameId)) return false;
    const belongsToAutoFrame = ancestors(objects, frameId).some(function (item) { return item.id === autoFrameId; });
    if (linked && !belongsToAutoFrame) return false;
    frame.sizeMode = linked ? "linked" : "independent";
    if (linked) {
      const previousWidth = frame.width, previousHeight = frame.height;
      frame.width = Math.max(1, finite(width, frame.width));
      frame.height = Math.max(1, finite(height, frame.height));
      frame.aspectRatio = frame.width / frame.height;
      childrenOf(objects, frame.id).filter(function (child) { return child.type === "image"; }).forEach(function (child) {
        const image = (images || []).find(function (entry) { return entry.id === child.imageId; });
        fitImageToFrame(frame, child, image, previousWidth, previousHeight, defaultFitMode);
      });
    }
    return true;
  }

  function groupSelection(objects, selectedIds, groupId) {
    const selected = selectionRoots(objects, selectedIds);
    if (selected.length < 2) return null;
    const parentIds = new Set(selected.map(parentId));
    if (parentIds.size !== 1) return null;
    const parent = parentIds.values().next().value;
    const left = Math.min.apply(null, selected.map(function (item) { return item.x; }));
    const top = Math.min.apply(null, selected.map(function (item) { return item.y; }));
    const right = Math.max.apply(null, selected.map(function (item) { return item.x + item.width; }));
    const bottom = Math.max.apply(null, selected.map(function (item) { return item.y + item.height; }));
    const group = normalizeObject({ id: groupId, type: "group", name: "그룹", x: left, y: top, width: right - left, height: bottom - top, parentId: parent });
    const firstIndex = Math.min.apply(null, selected.map(function (item) { return objects.indexOf(item); }));
    selected.forEach(function (item) {
      item.x -= left;
      item.y -= top;
      setParent(item, group.id, objects.concat([group]));
    });
    objects.splice(firstIndex, 0, group);
    return group;
  }

  function ungroup(objects, groupId) {
    const group = (objects || []).find(function (item) { return item.id === groupId && item.type === "group"; });
    if (!group) return [];
    const children = childrenOf(objects, group.id);
    children.forEach(function (child) {
      const worldOrigin = transformPoint(worldMatrix(objects, child.id), { x: 0, y: 0 });
      const nextParentId = parentId(group);
      const nextParent = nextParentId && (objects || []).find(function (item) { return item.id === nextParentId; });
      const parentMatrix = nextParent ? worldMatrix(objects, nextParent.id) : identity();
      const localOrigin = transformPoint(invert(parentMatrix), worldOrigin);
      const nextRotation = finite(child.rotation, 0) + finite(group.rotation, 0);
      const angle = nextRotation * Math.PI / 180;
      child.x = localOrigin.x - child.width / 2 + Math.cos(angle) * child.width / 2 - Math.sin(angle) * child.height / 2;
      child.y = localOrigin.y - child.height / 2 + Math.sin(angle) * child.width / 2 + Math.cos(angle) * child.height / 2;
      child.rotation = nextRotation;
      setParent(child, nextParentId, objects);
    });
    objects.splice(objects.indexOf(group), 1);
    return children;
  }

  return {
    parseRotationAngle: parseRotationAngle,
    rotationDelta: rotationDelta,
    normalizeWatermark: normalizeWatermark,
    factoryWatermarkLogo: factoryLogo,
    watermarkLogoSource: watermarkLogoSource,
    watermarkConfigured: watermarkConfigured,
    watermarkFont: watermarkFont,
    watermarkLayout: watermarkLayout,
    workspaceWatermarkTarget: workspaceWatermarkTarget,
    watermarkFonts: watermarkFonts,
    frontToBack: frontToBack,
    isLogicalLayer: isLogicalLayer,
    nextWorkspaceLayerName: nextWorkspaceLayerName,
    deletionIds: deletionIds,
    canMoveLayers: canMoveLayers,
    moveLayers: moveLayers,
    stackLayers: stackLayers,
    isVisible: isVisible,
    resizeImageBounds: resizeImageBounds,
    applyImageBounds: applyImageBounds,
    imageCropRect: imageCropRect,
    cropImageBounds: cropImageBounds,
    imageCropLimits: imageCropLimits,
    exportTargets: exportTargets,
    previewTargets: previewTargets,
    normalizeAdjustments: normalizeAdjustments,
    adjustmentLevels: adjustmentLevels,
    snapAxes: snapAxes,
    nextFrameName: nextFrameName,
    parentId: parentId,
    normalizeObject: normalizeObject,
    normalizeScene: normalizeScene,
    setParent: setParent,
    childrenOf: childrenOf,
    roots: roots,
    ancestors: ancestors,
    descendants: descendants,
    selectionRoots: selectionRoots,
    canInteract: canInteract,
    isLocked: isLocked,
    multiply: multiply,
    localMatrix: localMatrix,
    worldMatrix: worldMatrix,
    transformPoint: transformPoint,
    invert: invert,
    worldVectorToLocal: worldVectorToLocal,
    worldBounds: worldBounds,
    resizeLinkedFrames: resizeLinkedFrames,
    setFrameLink: setFrameLink,
    groupSelection: groupSelection,
    ungroup: ungroup
  };
});
