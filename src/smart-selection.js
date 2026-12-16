(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MI4MESmartSelection = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BIN_COUNT = 16 * 16 * 16;
  const MAX_DIMENSION = 768;

  function channelBin(y, cb, cr) {
    return (Math.min(15, y >> 4) * 256) + (Math.min(15, cb >> 4) * 16) + Math.min(15, cr >> 4);
  }

  function distanceTransform(mask, width, height, inside) {
    const length = width * height;
    const far = width + height + 1;
    const distance = new Float32Array(length);
    for (let index = 0; index < length; index++) distance[index] = ((mask[index] !== 0) === inside) ? far : 0;
    const diagonal = 1.41421356;
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const index = row + x;
        let value = distance[index];
        if (x) value = Math.min(value, distance[index - 1] + 1);
        if (y) {
          value = Math.min(value, distance[index - width] + 1);
          if (x) value = Math.min(value, distance[index - width - 1] + diagonal);
          if (x + 1 < width) value = Math.min(value, distance[index - width + 1] + diagonal);
        }
        distance[index] = value;
      }
    }
    for (let y = height - 1; y >= 0; y--) {
      const row = y * width;
      for (let x = width - 1; x >= 0; x--) {
        const index = row + x;
        let value = distance[index];
        if (x + 1 < width) value = Math.min(value, distance[index + 1] + 1);
        if (y + 1 < height) {
          value = Math.min(value, distance[index + width] + 1);
          if (x) value = Math.min(value, distance[index + width - 1] + diagonal);
          if (x + 1 < width) value = Math.min(value, distance[index + width + 1] + diagonal);
        }
        distance[index] = value;
      }
    }
    return distance;
  }

  function sampleHistogram(distance, roughMask, width, height, foreground) {
    const maxSamples = 10000;
    let eligible = 0;
    const minDepth = Math.max(1.5, Math.min(width, height) * .025);
    const bgBand = Math.max(3, Math.min(width, height) * .14);
    for (let index = 0; index < roughMask.length; index++) {
      const inRough = roughMask[index] !== 0;
      if (foreground ? (inRough && distance[index] >= minDepth) : (!inRough && distance[index] > 0 && distance[index] <= bgBand)) eligible++;
    }
    if (!eligible) return { count: 0, samples: [] };
    const step = Math.max(1, Math.ceil(eligible / maxSamples));
    const scores = [];
    let seen = 0, count = 0;
    for (let index = 0; index < roughMask.length; index++) {
      const inRough = roughMask[index] !== 0;
      if (!(foreground ? (inRough && distance[index] >= minDepth) : (!inRough && distance[index] > 0 && distance[index] <= bgBand))) continue;
      if (seen++ % step !== 0) continue;
      scores.push(index);
      count++;
    }
    return { count: count, samples: scores };
  }

  function smoothHistogram(histogram) {
    const result = new Float32Array(BIN_COUNT);
    let total = 0;
    for (let y = 0; y < 16; y++) for (let cb = 0; cb < 16; cb++) for (let cr = 0; cr < 16; cr++) {
      const index = y * 256 + cb * 16 + cr;
      let value = histogram[index];
      let weight = 1;
      if (y) { value += histogram[index - 256] * .12; weight += .12; }
      if (y < 15) { value += histogram[index + 256] * .12; weight += .12; }
      if (cb) { value += histogram[index - 16] * .12; weight += .12; }
      if (cb < 15) { value += histogram[index + 16] * .12; weight += .12; }
      if (cr) { value += histogram[index - 1] * .12; weight += .12; }
      if (cr < 15) { value += histogram[index + 1] * .12; weight += .12; }
      result[index] = value / weight;
      total += result[index];
    }
    if (total > 0) for (let index = 0; index < result.length; index++) result[index] /= total;
    return result;
  }

  function median(values) {
    if (!values.length) return 0;
    values.sort(function (a, b) { return a - b; });
    return values[Math.floor(values.length / 2)];
  }

  function makeBoundary(mask, width, height) {
    const left = [], right = [];
    const rowStep = Math.max(1, Math.ceil(height / 180));
    for (let y = 0; y < height; y += rowStep) {
      let minX = width, maxX = -1;
      const row = y * width;
      for (let x = 0; x < width; x++) if (mask[row + x]) { minX = Math.min(minX, x); maxX = x; }
      if (maxX < 0) continue;
      left.push({ x: minX + .5, y: y + .5 });
      right.push({ x: maxX + .5, y: y + .5 });
    }
    if (!left.length) return [];
    if ((height - 1) % rowStep !== 0) {
      const y = height - 1, row = y * width;
      let minX = width, maxX = -1;
      for (let x = 0; x < width; x++) if (mask[row + x]) { minX = Math.min(minX, x); maxX = x; }
      if (maxX >= 0) { left.push({ x: minX + .5, y: y + .5 }); right.push({ x: maxX + .5, y: y + .5 }); }
    }
    return left.concat(right.reverse());
  }

  function refineSelection(input) {
    const width = Math.floor(Number(input && input.width));
    const height = Math.floor(Number(input && input.height));
    const pixels = input && input.pixels;
    const roughMask = input && input.roughMask;
    const fail = function (reason) { return { accepted: false, reason: reason }; };
    if (!width || !height || width > MAX_DIMENSION || height > MAX_DIMENSION || width * height > MAX_DIMENSION * MAX_DIMENSION) return fail("size");
    if (!pixels || pixels.length < width * height * 4 || !roughMask || roughMask.length < width * height) return fail("input");
    const length = width * height;
    let roughArea = 0;
    for (let index = 0; index < length; index++) if (roughMask[index]) roughArea++;
    if (roughArea < 18 || roughArea > length * .92) return fail("rough-area");

    const insideDistance = distanceTransform(roughMask, width, height, true);
    const outsideDistance = distanceTransform(roughMask, width, height, false);
    const foreground = sampleHistogram(insideDistance, roughMask, width, height, true);
    const background = sampleHistogram(outsideDistance, roughMask, width, height, false);
    if (foreground.count < 18 || background.count < 18) return fail("not-enough-context");

    const bins = { y: new Uint8Array(length), cb: new Uint8Array(length), cr: new Uint8Array(length) };
    const fgHistogram = new Float32Array(BIN_COUNT), bgHistogram = new Float32Array(BIN_COUNT);
    const fgIndices = [], bgIndices = [];
    const fgSampleMask = new Uint8Array(length), bgSampleMask = new Uint8Array(length);
    foreground.samples.forEach(function (index) { fgSampleMask[index] = 1; });
    background.samples.forEach(function (index) { bgSampleMask[index] = 1; });
    for (let index = 0; index < length; index++) {
      const offset = index * 4, red = pixels[offset], green = pixels[offset + 1], blue = pixels[offset + 2];
      const y = bins.y[index] = Math.round(.299 * red + .587 * green + .114 * blue);
      const cb = bins.cb[index] = Math.round(Math.max(0, Math.min(255, 128 - .168736 * red - .331264 * green + .5 * blue)));
      const cr = bins.cr[index] = Math.round(Math.max(0, Math.min(255, 128 + .5 * red - .418688 * green - .081312 * blue)));
      const bin = channelBin(y, cb, cr);
      if (fgSampleMask[index]) fgHistogram[bin]++;
      if (bgSampleMask[index]) bgHistogram[bin]++;
    }

    const fgModel = smoothHistogram(fgHistogram), bgModel = smoothHistogram(bgHistogram);
    let overlap = 0;
    for (let index = 0; index < BIN_COUNT; index++) overlap += Math.min(fgModel[index], bgModel[index]);
    const separation = 1 - overlap;
    if (separation < .035) return fail("weak-separation");

    const odds = new Float32Array(length);
    const candidate = new Uint8Array(length);
    for (let index = 0; index < length; index++) {
      const bin = channelBin(bins.y[index], bins.cb[index], bins.cr[index]);
      const score = Math.log((fgModel[bin] + 1e-6) / (bgModel[bin] + 1e-6));
      odds[index] = score;
      candidate[index] = roughMask[index] ? (score > -.15 ? 1 : 0) : (score > 1.05 ? 1 : 0);
    }

    const erosionDepth = Math.max(1.5, Math.min(width, height) * .025);
    const cellSize = Math.max(4, Math.round(Math.min(width, height) / 32));
    const gridWidth = Math.ceil(width / cellSize), gridHeight = Math.ceil(height / cellSize);
    const gridBest = new Float32Array(gridWidth * gridHeight);
    const gridIndex = new Int32Array(gridWidth * gridHeight);
    gridBest.fill(-Infinity); gridIndex.fill(-1);
    for (let index = 0; index < length; index++) {
      if (!roughMask[index] || insideDistance[index] < erosionDepth || odds[index] <= .05) continue;
      const x = index % width, y = Math.floor(index / width);
      const cell = Math.floor(y / cellSize) * gridWidth + Math.floor(x / cellSize);
      if (odds[index] > gridBest[cell]) { gridBest[cell] = odds[index]; gridIndex[cell] = index; }
    }
    const seeds = [];
    for (let index = 0; index < gridIndex.length; index++) if (gridIndex[index] >= 0) {
      seeds.push(gridIndex[index]);
    }
    if (seeds.length < 2) return fail("no-foreground-seed");

    const visited = new Uint8Array(length);
    const queue = new Int32Array(length);
    let bestStart = -1, bestArea = 0, bestOutside = 0, bestInside = 0, totalSeededArea = 0;
    const neighborDx = [-1, 0, 1, -1, 1, -1, 0, 1];
    const neighborDy = [-1, -1, -1, 0, 0, 1, 1, 1];
    for (let seedIndex = 0; seedIndex < seeds.length; seedIndex++) {
      const start = seeds[seedIndex];
      if (visited[start] || !candidate[start]) continue;
      let head = 0, tail = 0, area = 0, outside = 0, inside = 0;
      queue[tail++] = start; visited[start] = 1;
      while (head < tail) {
        const current = queue[head++];
        area++;
        if (roughMask[current]) inside++; else outside++;
        const x = current % width, y = Math.floor(current / width);
        for (let direction = 0; direction < 8; direction++) {
          const nx = x + neighborDx[direction], ny = y + neighborDy[direction];
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          const next = ny * width + nx;
          if (visited[next] || !candidate[next]) continue;
          const delta = Math.abs(bins.y[current] - bins.y[next]) + .45 * (Math.abs(bins.cb[current] - bins.cb[next]) + Math.abs(bins.cr[current] - bins.cr[next]));
          if (delta > 112 && odds[next] < 2.2) continue;
          visited[next] = 1; queue[tail++] = next;
        }
      }
      totalSeededArea += area;
      if (area > bestArea) { bestStart = start; bestArea = area; bestOutside = outside; bestInside = inside; }
    }
    if (bestStart < 0 || bestArea < 12) return fail("empty-mask");
    if (totalSeededArea && bestArea / totalSeededArea < .76) return fail("disconnected");
    if (bestArea < roughArea * .06 || bestArea > roughArea * 1.18) return fail("area-change");
    if (bestOutside > roughArea * .18) return fail("expansion");
    const intersection = bestInside;
    const union = roughArea + bestArea - intersection;
    if (union && intersection / union < .16) return fail("excessive-deviation");
    if (union && intersection / union > .985) return fail("no-refinement");

    const resultMask = new Uint8Array(length);
    const resultVisited = new Uint8Array(length);
    let head = 0, tail = 0;
    queue[tail++] = bestStart; resultVisited[bestStart] = 1;
    while (head < tail) {
      const current = queue[head++]; resultMask[current] = 255;
      const x = current % width, y = Math.floor(current / width);
      for (let direction = 0; direction < 8; direction++) {
        const nx = x + neighborDx[direction], ny = y + neighborDy[direction];
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const next = ny * width + nx;
        if (resultVisited[next] || !candidate[next]) continue;
        const delta = Math.abs(bins.y[current] - bins.y[next]) + .45 * (Math.abs(bins.cb[current] - bins.cb[next]) + Math.abs(bins.cr[current] - bins.cr[next]));
        if (delta > 112 && odds[next] < 2.2) continue;
        resultVisited[next] = 1; queue[tail++] = next;
      }
    }
    return { accepted: true, mask: resultMask, boundary: makeBoundary(resultMask, width, height), quality: separation };
  }

  return { refineSelection: refineSelection, maxDimension: MAX_DIMENSION };
});
