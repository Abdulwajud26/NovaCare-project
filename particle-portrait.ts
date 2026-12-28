/**
 * Draws a cut-out portrait as thousands of dots with WebGL. Dots near the pointer
 * drift aside and ease home again. Movement is eased toward a target, never thrown
 * by velocity, so it stays calm however fast the pointer moves.
 */

type Rgb = [number, number, number];

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  /** Direction this dot leans when it scatters. */
  leanX: number;
  leanY: number;
  /** How far it leans, so neighbours part unevenly and no hard edge forms. */
  sway: number;
  phase: number;
  /** How quickly the dot follows its target, per second. */
  pace: number;
  /** How far the dot floats while idle, in px. */
  float: number;
}

const SHADOW: Rgb = [0.02, 0.16, 0.165];
const MID: Rgb = [0.2, 0.5, 0.475];
const LIGHT: Rgb = [1, 1, 1];

const VERTEX = `
attribute vec2 aPosition;
attribute vec4 aLook;
uniform vec2 uSize;
uniform float uRatio;
varying vec3 vColor;
void main() {
  vec2 clip = aPosition / uSize * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = aLook.w * uRatio;
  vColor = aLook.rgb;
}`;

const FRAGMENT = `
precision mediump float;
uniform float uAlpha;
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.38, 0.5, d)) * uAlpha;
  gl_FragColor = vec4(vColor * a, a);
}`;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
  mix(a[2], b[2], t),
];
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function tone(luminance: number): Rgb {
  const t = clamp01((luminance - 0.04) / 0.86);
  return t < 0.5 ? mixRgb(SHADOW, MID, t / 0.5) : mixRgb(MID, LIGHT, (t - 0.5) / 0.5);
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Returns a cleanup function, or null when the browser cannot draw it. */
export function startParticlePortrait(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  { still, onLost }: { still: boolean; onLost: () => void },
): (() => void) | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vertex || !fragment) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const positionBuffer = gl.createBuffer();
  const lookBuffer = gl.createBuffer();
  const aPosition = gl.getAttribLocation(program, "aPosition");
  const aLook = gl.getAttribLocation(program, "aLook");
  const uSize = gl.getUniformLocation(program, "uSize");
  const uRatio = gl.getUniformLocation(program, "uRatio");
  const uAlpha = gl.getUniformLocation(program, "uAlpha");

  let particles: Particle[] = [];
  let positions = new Float32Array(0);
  let width = 0;
  let height = 0;
  let ratio = 1;
  let assembled = still;
  let alpha = still ? 1 : 0;
  let age = 0;
  let frame = 0;
  let last = 0;
  let visible = false;
  const pointer = { x: 0, y: 0, toX: 0, toY: 0, strength: 0, active: false };

  function build() {
    if (!gl) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    // The portrait stands on the bottom edge, filling the frame.
    const scale = Math.min(
      (width * 1.02) / image.naturalWidth,
      (height * 0.95) / image.naturalHeight,
    );
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const cell = Math.max(2.3, drawWidth / 172);
    const columns = Math.floor(drawWidth / cell);
    const rows = Math.floor(drawHeight / cell);
    const offsetX = (width - drawWidth) / 2;
    const offsetY = height - drawHeight;

    const sample = document.createElement("canvas");
    sample.width = columns;
    sample.height = rows;
    const context = sample.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, columns, rows);
    const pixels = context.getImageData(0, 0, columns, rows).data;

    particles = [];
    const looks: number[] = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const at = (row * columns + column) * 4;
        const opacity = (pixels[at + 3] ?? 0) / 255;
        if (opacity < 0.45) continue;

        // Let the shoulders dissolve into loose dots toward the edges.
        const down = row / rows;
        const across = Math.abs(column / columns - 0.5) * 2;
        const solid = Math.min(clamp01((1 - down) / 0.24), clamp01((1 - across) / 0.2 + 0.05));
        if (Math.random() > 0.06 + solid * 0.94) continue;

        const luminance =
          ((pixels[at] ?? 0) * 0.299 +
            (pixels[at + 1] ?? 0) * 0.587 +
            (pixels[at + 2] ?? 0) * 0.114) /
          255;
        const loose = 1 - solid;
        const angle = Math.random() * Math.PI * 2;
        const homeX =
          offsetX + (column + 0.5) * cell + (Math.random() - 0.5) * cell * (0.3 + loose * 5);
        const homeY =
          offsetY + (row + 0.5) * cell + (Math.random() - 0.5) * cell * (0.3 + loose * 5);
        const spread = 40 + Math.random() * 130;
        particles.push({
          homeX,
          homeY,
          x: assembled ? homeX : homeX + Math.cos(angle) * spread,
          y: assembled ? homeY : homeY + Math.sin(angle) * spread,
          leanX: Math.cos(angle),
          leanY: Math.sin(angle),
          sway: 0.15 + Math.random() ** 2 * 1.15,
          phase: Math.random() * Math.PI * 2,
          pace: 2.2 + Math.random() * 3,
          float: 0.35 + loose * 3 + (Math.random() < 0.03 ? 3 : 0),
        });
        looks.push(...tone(luminance), cell * (luminance > 0.7 ? 0.92 : 1.08));
      }
    }

    positions = new Float32Array(particles.length * 2);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uSize, width, height);
    gl.uniform1f(uRatio, ratio);
    gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(looks), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aLook);
    gl.vertexAttribPointer(aLook, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
    draw();
  }

  function draw() {
    if (!gl) return;
    let at = 0;
    for (const particle of particles) {
      positions[at++] = particle.x;
      positions[at++] = particle.y;
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uAlpha, alpha);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
    gl.drawArrays(gl.POINTS, 0, particles.length);
  }

  function step(now: number) {
    const elapsed = Math.min((now - last) / 1000, 0.05);
    last = now;
    age += elapsed;
    alpha = Math.min(1, alpha + elapsed * 1.1);
    // The first gathering is slower than the return after a touch.
    const settle = assembled ? 1 : Math.min(1, 0.35 + age * 0.35);
    if (age > 2.5) assembled = true;

    pointer.strength +=
      ((pointer.active ? 1 : 0) - pointer.strength) * (1 - Math.exp(-elapsed * 4));
    pointer.x += (pointer.toX - pointer.x) * (1 - Math.exp(-elapsed * 9));
    pointer.y += (pointer.toY - pointer.y) * (1 - Math.exp(-elapsed * 9));
    const reach = Math.min(170, width * 0.34);
    const time = now / 1000;

    for (const particle of particles) {
      let toX = particle.homeX + Math.sin(time * 0.7 + particle.phase) * particle.float;
      let toY = particle.homeY + Math.cos(time * 0.55 + particle.phase * 1.7) * particle.float;
      const dx = particle.homeX - pointer.x;
      const dy = particle.homeY - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (pointer.strength > 0.002 && distance < reach) {
        const near = 1 - distance / reach;
        const push = near * near * (3 - 2 * near) * reach * 0.34 * pointer.strength;
        const away = distance || 1;
        toX += ((dx / away) * 0.12 + particle.leanX * particle.sway) * push;
        toY += ((dy / away) * 0.12 + particle.leanY * particle.sway) * push;
      }
      const follow = 1 - Math.exp(-elapsed * particle.pace * settle);
      particle.x += (toX - particle.x) * follow;
      particle.y += (toY - particle.y) * follow;
    }
    draw();
    frame = requestAnimationFrame(step);
  }

  function run() {
    cancelAnimationFrame(frame);
    if (still || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  function onMove(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    pointer.toX = event.clientX - box.left;
    pointer.toY = event.clientY - box.top;
    if (!pointer.active && pointer.strength < 0.05) {
      pointer.x = pointer.toX;
      pointer.y = pointer.toY;
    }
    pointer.active = true;
  }
  function onLeave() {
    pointer.active = false;
  }
  function onUp(event: PointerEvent) {
    if (event.pointerType !== "mouse") pointer.active = false;
  }
  function onContextLost() {
    cancelAnimationFrame(frame);
    onLost();
  }

  build();
  const resize = new ResizeObserver(() => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) build();
  });
  resize.observe(canvas);
  const watch = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      run();
    },
    { threshold: 0.15 },
  );
  watch.observe(canvas);

  if (!still) {
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
  }
  canvas.addEventListener("webglcontextlost", onContextLost);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    canvas.removeEventListener("pointerdown", onMove);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("pointercancel", onLeave);
    canvas.removeEventListener("webglcontextlost", onContextLost);
  };
}
