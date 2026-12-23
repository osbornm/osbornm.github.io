// Use a single coordinate system for the wireframe at every screen density.
const width = 2000;
const height = 850;
const columns = 130;
const depth = 72;
const cycleMs = 44000;
const tau = Math.PI * 2;
const { sin, cos, exp } = Math;
type Color = [number, number, number];
const aqua: Color = [101, 242, 210];
const blue: Color = [102, 149, 255];
const violet: Color = [155, 113, 255];

function color(rgb: Color, alpha: number) {
  return `rgba(${rgb.join(",")},${alpha})`;
}

function mix(a: Color, b: Color, weight: number): Color {
  const value = (i: number) => Math.round(a[i] + weight * (b[i] - a[i]));
  return [value(0), value(1), value(2)];
}

function bell(x: number, spread: number) {
  return exp((-x * x) / (spread * spread));
}

// Precompute the elevation and displacement of the mesh and its lights together.
function vertex(u: number, t: number) {
  const x = u + 0.022 * t * sin(12 * u + 6 * t) + 0.04 * t * (u - 0.65);
  const back =
    0.56 * bell(u - 0.775 + 0.054 * sin(t * 6 + 0.6), 0.126) * bell(t - 0.23, 0.25) +
    0.31 * bell(u - 0.992, 0.14) * bell(t - 0.1, 0.38) +
    0.225 * bell(u - 0.575, 0.124) * bell(t - 0.12, 0.29);
  const middle =
    0.352 * bell(u - 0.908, 0.137) * bell(t - 0.63, 0.25) +
    0.292 * bell(u - 0.58 - 0.05 * sin(t * 7), 0.141) * bell(t - 0.57, 0.23);
  const front =
    0.34 * bell(u - 0.325, 0.169) * bell(t - 0.76, 0.19) +
    0.205 * bell(u - 0.74, 0.171) * bell(t - 0.84, 0.21);
  const ripple =
    0.047 * sin(38 * u + 5 * t) * cos(12 * t + 2.4 * u) +
    0.026 * cos(46 * u + 16 * t) +
    0.023 * sin(19 * u + 6 * t);
  const elevation =
    (back + middle + front + ripple + 0.11) * (0.17 + 0.83 / (1 + exp(-12 * (u - 0.331))));
  const y = 0.694 + 0.65 * t - elevation * 0.925;

  // The summit sinks as its shoulder and the pass to its right rise. The
  // cosine offset keeps the original silhouette at rest and leaves headroom.
  const summit = bell(u - 0.73, 0.067) * bell(t - 0.21, 0.19);
  const shoulder = bell(u - 0.64, 0.068) * bell(t - 0.15, 0.18);
  const pass = bell(u - 0.852, 0.08) * bell(t - 0.19, 0.28);
  const crestShift = 0.044 * summit - 0.017 * shoulder;
  const crestMotion = 0.05 * summit - 0.054 * shoulder - 0.06 * pass;

  // The distant peak and the basin move on the longer cycle, opposite the
  // nearer ridges. Varying the amplitude across each slope changes its shape.
  const distantPeak = bell(u - 0.97, 0.088) * bell(t - 0.09, 0.22);
  const basin = bell(u - 0.71, 0.112) * bell(t - 0.59, 0.21);
  const valleyMotion = 0.07 * distantPeak + 0.066 * basin - 0.21 * middle;

  const f = u * 9 - t * 3.8,
    g = u * 21 - 2.7 * t,
    h = 5.9 * t - 1.74 * u;
  return {
    x: x * width,
    y: (y + crestShift) * height,
    ax: (0.013 + 0.008 * t) * cos(h) * width,
    bx: (0.013 + 0.008 * t) * sin(h) * width,
    ay: (0.017 * cos(f) + valleyMotion) * height,
    by: 0.017 * sin(f) * height,
    cy: (0.007 * cos(g) + crestMotion) * height,
    dy: (0.007 * sin(g) - crestShift) * height,
  };
}

function ridge(ctx: CanvasRenderingContext2D, t: number) {
  const base = mix(aqua, blue, 0.1 + t * 0.55);
  const alpha = 0.63 + 0.31 * cos(10 * t + 0.77) ** 4;
  const stroke = ctx.createLinearGradient(0, 0, width, 0);
  stroke.addColorStop(0, color(violet, 0.05));
  stroke.addColorStop(0.32, color(violet, 0.68 * alpha));
  stroke.addColorStop(0.56, color(mix(blue, violet, 0.48), alpha));
  stroke.addColorStop(0.78, color(base, alpha));
  stroke.addColorStop(1, color(mix(base, blue, 0.24), alpha));
  const fill = ctx.createLinearGradient(0, 0, width, 0);
  fill.addColorStop(0, "#0b101b");
  fill.addColorStop(0.47, "#101730");
  fill.addColorStop(0.8, color(mix([12, 20, 33], base, 0.09 * (1 - t) + 0.018), 1));
  fill.addColorStop(1, "#0e1b29");
  return {
    vertices: Array.from({ length: columns }, (_, k) => vertex(0.249 + k / 154, t)),
    x: new Float32Array(columns),
    y: new Float32Array(columns),
    stroke,
    fill,
  };
}

function glow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  c: Color,
  alpha: number,
) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, color(c, alpha));
  light.addColorStop(0.48, color(c, alpha * 0.42));
  light.addColorStop(1, color(c, 0));
  ctx.fillStyle = light;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}

function paintSky(sky: HTMLCanvasElement) {
  const ctx = sky.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(sky.width / width, 0, 0, sky.height / height, 0, 0);
  glow(ctx, width * 0.79, height * 0.62, width * 0.33, blue, 0.145);
  glow(ctx, width * 0.762, height * 0.44, width * 0.194, aqua, 0.091);
  for (let i = 12; i < 54; i++)
    for (let j = 0; j < 22; j++) {
      const alpha = Math.min(1, (i - 12) / 24) * Math.min(1, j * 0.13);
      dot(
        ctx,
        ((i + 0.54) * width) / 54,
        ((j + 0.5) * height) / 22,
        1.52,
        color([151, 182, 238], alpha * 0.34),
      );
    }
}

function renderMesh(ctx: CanvasRenderingContext2D, sky: HTMLCanvasElement) {
  const rows = Array.from({ length: depth }, (_, i) => ridge(ctx, i / (depth - 1)));
  const lights = [
    [0.73, 0.23],
    [0.94, 0.59],
    [0.625, 0.59],
  ].map(([u, t]) => ({ u, point: vertex(u, t) }));

  return (phase: number) => {
    const s = sin(phase),
      c = cos(phase),
      s2 = sin(2 * phase),
      c2 = cos(2 * phase);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(sky, 0, 0, width, height);
    for (const { x, y, vertices } of rows) {
      for (let k = 0; k < columns; k++) {
        const p = vertices[k];
        x[k] = p.x + p.ax * s + p.bx * c;
        y[k] = p.y + p.ay * s + p.by * c + p.cy * s2 + p.dy * c2;
      }
    }
    // Paint back to front with a small overlap so moving edges never leave gaps.
    for (let j = 0; j < depth - 1; j++) {
      const { x, y, fill, stroke } = rows[j],
        next = rows[j + 1];
      ctx.beginPath();
      ctx.moveTo(x[0], y[0]);
      for (let k = 1; k < columns; k++) ctx.lineTo(x[k], y[k]);
      for (let k = columns - 1; k >= 0; k--) ctx.lineTo(next.x[k], Math.max(y[k], next.y[k]) + 4);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x[0], y[0]);
      for (let k = 1; k < columns; k++) ctx.lineTo(x[k], y[k]);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = j % 6 === 0 ? 2.2 : 1.53;
      ctx.stroke();
      ctx.beginPath();
      for (let k = 0; k < columns; k++) {
        ctx.moveTo(x[k], y[k]);
        ctx.lineTo(next.x[k], next.y[k]);
      }
      ctx.lineWidth = 1.21;
      ctx.globalAlpha = 0.74;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    for (const { point: p, u } of lights) {
      const x = p.x + p.ax * s + p.bx * c,
        y = p.y + p.ay * s + p.by * c + p.cy * s2 + p.dy * c2;
      const tone: Color = u < 0.7 ? [149, 141, 255] : aqua;
      const beam = ctx.createLinearGradient(x, y - 100, x, y);
      beam.addColorStop(0, color(tone, 0));
      beam.addColorStop(1, color(tone, 0.77));
      ctx.strokeStyle = beam;
      ctx.lineWidth = 1.46;
      ctx.beginPath();
      ctx.moveTo(x, y - 100);
      ctx.lineTo(x, y);
      ctx.stroke();
      const r = 4.6 + 0.42 * sin(phase * 2 + u * 9);
      glow(ctx, x, y, r * 6, tone, 0.6);
      dot(ctx, x, y, r, color(tone, 1));
      dot(ctx, x - 0.14 * r, y - 0.17 * r, r * 0.48, "#f2fffd");
    }
  };
}

export function mountTerrain(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const sky = document.createElement("canvas");
  const draw = renderMesh(context, sky);
  let phase = 0,
    lastTime = 0,
    frame = 0,
    visible = false,
    playing = false;
  const resize = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(2.25, Math.max(1.65, window.devicePixelRatio), 2200 / w);
    canvas.width = sky.width = Math.round(w * scale);
    canvas.height = sky.height = Math.round(h * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineJoin = "round";
    paintSky(sky);
    draw(phase);
  };
  function tick(time: number) {
    const elapsed = time - lastTime;
    if (elapsed >= 1000 / 30 - 1) {
      phase = (phase + (tau * Math.min(elapsed, 100)) / cycleMs) % tau;
      lastTime = time;
      draw(phase);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (playing && visible && !document.hidden) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  return {
    setPlaying(value: boolean) {
      playing = value;
      sync();
    },
    destroy() {
      playing = false;
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
    },
  };
}
