import type { Mask } from "./flow-field";

// Where the page's words are, as a coarse blurred grid. Text on a solid card
// already has its own ground, so only text sitting on the open background counts.
const TEXT = "main :is(h1,h2,h3,p,li,blockquote,figcaption,dt,dd,button,a), [data-nav] a, [data-nav] button, [data-wordmark] > img";
const SOLID = ".bg-surface, .bg-accent, [data-showcase], [popover], dialog";
const CELL = 28;
const PAD = 26;

export function createQuietMask() {
  let cols = 0;
  let rows = 0;
  let target = new Float32Array(0);
  let current = new Float32Array(0);
  let scratch = new Float32Array(0);
  let data = new Uint8Array(0);
  const range = document.createRange();

  function resize(width: number, height: number) {
    cols = Math.ceil(width / CELL);
    rows = Math.ceil(height / CELL);
    target = new Float32Array(cols * rows);
    current = new Float32Array(cols * rows);
    scratch = new Float32Array(cols * rows);
    data = new Uint8Array(cols * rows);
  }

  function blur(from: Float32Array, to: Float32Array, stepX: number, stepY: number) {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let sum = 0;
        for (let k = -2; k <= 2; k++) {
          const cx = Math.max(0, Math.min(cols - 1, x + k * stepX));
          const cy = Math.max(0, Math.min(rows - 1, y + k * stepY));
          sum += from[cy * cols + cx] * (3 - Math.abs(k));
        }
        to[y * cols + x] = sum / 9;
      }
    }
  }

  /** Read the text positions again. */
  function measure(width: number, height: number) {
    target.fill(0);
    for (const el of document.querySelectorAll(TEXT)) {
      const box = el.getBoundingClientRect();
      if (box.bottom < -80 || box.top > height + 80 || box.width < 4 || el.closest(SOLID)) continue;
      // The words themselves, not the full-width block they sit in.
      range.selectNodeContents(el);
      const r = el instanceof HTMLImageElement ? box : range.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      const x0 = Math.max(0, Math.floor(((r.left - PAD) / width) * cols));
      const x1 = Math.min(cols, Math.ceil(((r.right + PAD) / width) * cols));
      const y0 = Math.max(0, Math.floor(((r.top - PAD) / height) * rows));
      const y1 = Math.min(rows, Math.ceil(((r.bottom + PAD) / height) * rows));
      // GL rows run bottom to top.
      for (let y = y0; y < y1; y++) target.fill(1, (rows - 1 - y) * cols + x0, (rows - 1 - y) * cols + Math.max(x0, x1));
    }
    // Three passes: a wide, round falloff with no visible box edges.
    for (let pass = 0; pass < 3; pass++) {
      blur(target, scratch, 1, 0);
      blur(scratch, target, 0, 1);
    }
  }

  /** Ease toward the last measurement (1 = jump there). */
  function step(ease: number): Mask {
    for (let i = 0; i < current.length; i++) {
      current[i] += (target[i] - current[i]) * ease;
      data[i] = current[i] * 255;
    }
    return { data, cols, rows };
  }

  return { resize, measure, step };
}
