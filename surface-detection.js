// Camera-only surface analysis for Virtual-ITG.
// Uses a local Depth Anything V2 model, then fits a plane to the inferred
// depth point cloud. This estimates a visible plane; it is not metric AR tracking.
export class CameraSurfaceDetector {
  constructor(video, onUpdate, onStatus = () => {}) {
    this.video = video;
    this.onUpdate = onUpdate;
    this.onStatus = onStatus;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    this.estimator = null;
    this.timer = 0;
    this.busy = false;
    this.stopped = false;
    this.previous = null;
    this.stableFrames = 0;
  }

  async start() {
    this.stopped = false;
    this.onStatus('LOADING DEPTH ANYTHING V2');
    const { pipeline, RawImage, env } = await import(
      'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'
    );
    env.useBrowserCache = true;
    env.allowLocalModels = false;
    try {
      this.estimator = await pipeline(
        'depth-estimation',
        'onnx-community/depth-anything-v2-small',
        { device: 'webgpu' }
      );
      this.onStatus('DEPTH MODEL READY · WEBGPU');
    } catch (gpuError) {
      console.warn('Depth WebGPU unavailable; switching to WASM', gpuError);
      this.estimator = await pipeline(
        'depth-estimation',
        'onnx-community/depth-anything-v2-small',
        { device: 'wasm' }
      );
      this.onStatus('DEPTH MODEL READY · WASM');
    }
    this.RawImage = RawImage;
    this.scan();
  }

  stop() {
    this.stopped = true;
    clearTimeout(this.timer);
  }

  async scan() {
    if (this.stopped || this.busy || !this.estimator) return;
    if (this.video.readyState < 2) {
      this.timer = setTimeout(() => this.scan(), 700);
      return;
    }
    this.busy = true;
    try {
      this.canvas.width = 320;
      const sourceWidth = this.video.videoWidth || 4;
      const sourceHeight = this.video.videoHeight || 3;
      this.canvas.height = Math.max(160, Math.round(320 * sourceHeight / sourceWidth));
      this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
      const image = this.RawImage.fromCanvas(this.canvas);
      const output = await this.estimator(image);
      const candidate = this.fitPlane(output);
      if (candidate && candidate.confidence >= 0.16) {
        const p = this.previous;
        const stable = p &&
          Math.hypot(candidate.cx - p.cx, candidate.cy - p.cy) < 0.075 &&
          Math.abs(candidate.width - p.width) < 0.18 &&
          Math.abs(candidate.height - p.height) < 0.18;
        this.stableFrames = stable ? this.stableFrames + 1 : 1;
        this.previous = candidate;
        this.onUpdate(candidate, this.stableFrames);
      } else {
        this.previous = null;
        this.stableFrames = 0;
        this.onUpdate(null, 0);
      }
    } catch (error) {
      console.warn('Camera depth frame failed', error);
      this.onStatus('DEPTH ANALYSIS RETRYING');
    } finally {
      this.busy = false;
      if (!this.stopped) this.timer = setTimeout(() => this.scan(), 1150);
    }
  }

  fitPlane(output) {
    const tensor = output?.predicted_depth;
    if (!tensor?.data || !tensor?.dims?.length) return null;
    const h = tensor.dims[tensor.dims.length - 2];
    const w = tensor.dims[tensor.dims.length - 1];
    const data = tensor.data;
    const values = [];
    const stride = Math.max(1, Math.floor(data.length / 5000));
    for (let i = 0; i < data.length; i += stride) {
      if (Number.isFinite(data[i])) values.push(data[i]);
    }
    values.sort((a, b) => a - b);
    if (values.length < 300) return null;
    const q = p => values[Math.floor((values.length - 1) * p)];
    const lo = q(0.05), hi = q(0.95), span = Math.max(1e-5, hi - lo);
    const points = [];
    const step = Math.max(5, Math.floor(Math.min(w, h) / 42));
    const tan = Math.tan(55 * Math.PI / 360);
    for (let py = step; py < h - step; py += step) {
      for (let px = step; px < w - step; px += step) {
        const raw = data[py * w + px];
        if (!Number.isFinite(raw)) continue;
        const d = Math.max(0, Math.min(1, (raw - lo) / span));
        const z = -(0.75 + (1 - d) * 1.65);
        const nx = (px / w - 0.5) * 2 * tan * (w / h);
        const ny = (0.5 - py / h) * 2 * tan;
        points.push({
          x: nx * -z, y: ny * -z, z,
          u: px / w, v: py / h
        });
      }
    }
    if (points.length < 350) return null;

    let best = null, bestCount = 0, seed = 1729;
    const randomIndex = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed % points.length;
    };
    const threshold = 0.018;
    for (let iteration = 0; iteration < 220; iteration++) {
      const a = points[randomIndex()];
      const b = points[randomIndex()];
      const c = points[randomIndex()];
      const ab = [b.x-a.x, b.y-a.y, b.z-a.z];
      const ac = [c.x-a.x, c.y-a.y, c.z-a.z];
      let nx = ab[1]*ac[2] - ab[2]*ac[1];
      let ny = ab[2]*ac[0] - ab[0]*ac[2];
      let nz = ab[0]*ac[1] - ab[1]*ac[0];
      const length = Math.hypot(nx, ny, nz);
      if (length < 1e-6) continue;
      nx /= length; ny /= length; nz /= length;
      const d = -(nx*a.x + ny*a.y + nz*a.z);
      const inliers = [];
      for (const p of points) {
        if (Math.abs(nx*p.x + ny*p.y + nz*p.z + d) < threshold) inliers.push(p);
      }
      if (inliers.length > bestCount) {
        bestCount = inliers.length;
        best = { nx, ny, nz, inliers };
      }
    }
    if (!best || bestCount < Math.max(90, points.length * 0.12)) return null;

    const us = best.inliers.map(p => p.u);
    const vs = best.inliers.map(p => p.v);
    const minX = Math.min(...us), maxX = Math.max(...us);
    const minY = Math.min(...vs), maxY = Math.max(...vs);
    const width = maxX - minX, height = maxY - minY;
    const boxArea = width * height;
    if (boxArea < 0.025 || boxArea > 0.96 || width < 0.16 || height < 0.09) return null;

    let cx = 0, cy = 0, cz = 0;
    for (const p of best.inliers) { cx += p.x; cy += p.y; cz += p.z; }
    cx /= bestCount; cy /= bestCount; cz /= bestCount;
    return {
      cx: (minX + maxX) / 2, cy: (minY + maxY) / 2,
      minX, maxX, minY, maxY, width, height,
      depth: Math.abs(cz),
      normal: { x: best.nx, y: best.ny, z: best.nz },
      confidence: bestCount / points.length
    };
  }
}
