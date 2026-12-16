/* Loaded only after the user completes a Smart Selection lasso gesture. */
importScripts("./smart-selection.js");

self.onmessage = function (event) {
  const message = event.data || {};
  if (message.type !== "refine") return;
  const requestId = message.requestId;
  try {
    const result = self.MI4MESmartSelection.refineSelection({
      width: message.width,
      height: message.height,
      pixels: new Uint8ClampedArray(message.pixels),
      roughMask: new Uint8Array(message.roughMask)
    });
    const transfers = result && result.accepted && result.mask ? [result.mask.buffer] : [];
    self.postMessage({ requestId: requestId, result: result }, transfers);
  } catch (_) {
    self.postMessage({ requestId: requestId, result: { accepted: false, reason: "processing-error" } });
  }
};
